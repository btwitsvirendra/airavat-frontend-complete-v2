import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api, BackendProduct } from '../api';
import { Product } from './productsSlice';

// ============================================================================
// Types
// ============================================================================

interface WishlistState {
  items: Product[];
  productIds: Set<string>;
  isLoading: boolean;
  error: string | null;
}

// ============================================================================
// Helper Functions
// ============================================================================

function transformProduct(product: BackendProduct): Product {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    specifications: product.specifications,
    basePrice: product.basePrice,
    minOrderQuantity: product.minOrderQuantity,
    maxOrderQuantity: product.maxOrderQuantity,
    stockQuantity: product.stockQuantity,
    status: product.status,
    isFeatured: product.isFeatured,
    images: product.images || [],
    categoryId: product.categoryId,
    category: product.category ? {
      id: product.category.id,
      name: product.category.name,
      slug: product.category.slug,
    } : undefined,
    businessId: product.businessId,
    business: product.business ? {
      id: product.business.id,
      businessName: product.business.businessName,
      displayName: product.business.displayName,
      slug: product.business.slug,
      isVerified: product.business.isVerified,
      logo: product.business.logo,
      rating: product.business.rating,
    } : undefined,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

// ============================================================================
// Async Thunks
// ============================================================================

export const fetchWishlist = createAsyncThunk(
  'wishlist/fetchWishlist',
  async (_, { rejectWithValue }) => {
    const response = await api.wishlist.get();
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch wishlist');
    }

    return (response.data || []).map(transformProduct);
  }
);

export const addToWishlist = createAsyncThunk(
  'wishlist/addToWishlist',
  async (productId: string, { rejectWithValue }) => {
    const response = await api.wishlist.add(productId);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to add to wishlist');
    }

    return productId;
  }
);

export const removeFromWishlist = createAsyncThunk(
  'wishlist/removeFromWishlist',
  async (productId: string, { rejectWithValue }) => {
    const response = await api.wishlist.remove(productId);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to remove from wishlist');
    }

    return productId;
  }
);

export const checkWishlistItem = createAsyncThunk(
  'wishlist/checkWishlistItem',
  async (productId: string, { rejectWithValue }) => {
    const response = await api.wishlist.check(productId);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to check wishlist');
    }

    return {
      productId,
      isInWishlist: response.data?.isInWishlist || false,
    };
  }
);

// ============================================================================
// Slice
// ============================================================================

// Convert Set to serializable array for Redux
const initialState: WishlistState = {
  items: [],
  productIds: new Set<string>(),
  isLoading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearWishlist: (state) => {
      state.items = [];
      state.productIds = new Set();
    },
    // Optimistic add
    optimisticAdd: (state, action) => {
      state.productIds.add(action.payload.id);
      state.items = [action.payload, ...state.items];
    },
    // Optimistic remove
    optimisticRemove: (state, action) => {
      state.productIds.delete(action.payload);
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    // Fetch Wishlist
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
        state.productIds = new Set(action.payload.map((p) => p.id));
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Add to Wishlist
    builder
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.productIds.add(action.payload);
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    // Remove from Wishlist
    builder
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.productIds.delete(action.payload);
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(removeFromWishlist.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    // Check Wishlist Item
    builder
      .addCase(checkWishlistItem.fulfilled, (state, action) => {
        if (action.payload.isInWishlist) {
          state.productIds.add(action.payload.productId);
        } else {
          state.productIds.delete(action.payload.productId);
        }
      });
  },
});

export const { clearError, clearWishlist, optimisticAdd, optimisticRemove } = wishlistSlice.actions;
export default wishlistSlice.reducer;
