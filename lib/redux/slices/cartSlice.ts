import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api, getCartSessionId, BackendCartItem } from '../api';
import { RootState } from '../store';

// ============================================================================
// Types
// ============================================================================

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
  note?: string;
  product: {
    id: string;
    name: string;
    slug: string;
    images: string[];
    businessId: string;
    business: {
      id: string;
      businessName: string;
      slug: string;
    };
  };
  variant: {
    id: string;
    sku: string;
    variantName?: string;
    attributes?: Record<string, any>;
    basePrice: number;
    stockQuantity: number;
    images?: string[];
  };
}

export interface CartItemBySeller {
  seller: {
    id: string;
    businessName: string;
    slug?: string;
  };
  items: CartItem[];
  subtotal: number;
}

interface CartState {
  items: CartItem[];
  itemsBySeller: CartItemBySeller[];
  summary: {
    subtotal: number;
    itemCount: number;
  };
  isLoading: boolean;
  isUpdating: boolean;
  error: string | null;
  lastUpdated: string | null;
}

// ============================================================================
// Helper Functions
// ============================================================================

function transformCartItem(item: BackendCartItem): CartItem {
  return {
    id: item.id,
    productId: item.productId,
    variantId: item.variantId,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    note: item.note,
    product: {
      id: item.product.id,
      name: item.product.name,
      slug: item.product.slug,
      images: item.product.images,
      businessId: item.product.businessId,
      business: {
        id: item.product.business.id,
        businessName: item.product.business.businessName,
        slug: item.product.business.slug,
      },
    },
    variant: {
      id: item.variant.id,
      sku: item.variant.sku,
      variantName: item.variant.variantName,
      attributes: item.variant.attributes,
      basePrice: item.variant.basePrice,
      stockQuantity: item.variant.stockQuantity,
      images: item.variant.images,
    },
  };
}

// ============================================================================
// Async Thunks
// ============================================================================

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as RootState;
    const sessionId = state.auth.isAuthenticated ? undefined : getCartSessionId();
    
    const response = await api.cart.get(sessionId);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch cart');
    }

    return {
      items: response.data?.items?.map(transformCartItem) || [],
      itemsBySeller: response.data?.itemsBySeller || [],
      summary: response.data?.summary || { subtotal: 0, itemCount: 0 },
    };
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async (data: { variantId: string; quantity?: number; note?: string }, { getState, rejectWithValue }) => {
    const state = getState() as RootState;
    const sessionId = state.auth.isAuthenticated ? undefined : getCartSessionId();
    
    const response = await api.cart.add({
      ...data,
      sessionId,
    });
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to add to cart');
    }

    return response.data?.cartItem ? transformCartItem(response.data.cartItem as any) : null;
  }
);

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async (data: { itemId: string; quantity?: number; note?: string }, { rejectWithValue }) => {
    const response = await api.cart.update(data.itemId, {
      quantity: data.quantity,
      note: data.note,
    });
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to update cart');
    }

    return {
      itemId: data.itemId,
      updates: {
        quantity: data.quantity,
        note: data.note,
      },
    };
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (itemId: string, { rejectWithValue }) => {
    const response = await api.cart.remove(itemId);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to remove item');
    }

    return itemId;
  }
);

export const clearCart = createAsyncThunk(
  'cart/clearCart',
  async (_, { rejectWithValue }) => {
    const response = await api.cart.clear();
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to clear cart');
    }

    return null;
  }
);

export const mergeCart = createAsyncThunk(
  'cart/mergeCart',
  async (_, { dispatch, rejectWithValue }) => {
    const sessionId = getCartSessionId();
    
    if (!sessionId) {
      return null;
    }

    const response = await api.cart.merge(sessionId);
    
    if (!response.success) {
      // Don't fail if merge fails, just fetch the cart
      console.warn('Cart merge failed:', response.error?.message);
    }

    // Clear local session ID
    if (typeof window !== 'undefined') {
      localStorage.removeItem('cart_session_id');
    }

    // Fetch updated cart
    dispatch(fetchCart());
    
    return null;
  }
);

export const getCartCount = createAsyncThunk(
  'cart/getCartCount',
  async (_, { rejectWithValue }) => {
    const response = await api.cart.getCount();
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to get cart count');
    }

    return response.data?.count || 0;
  }
);

// ============================================================================
// Slice
// ============================================================================

const initialState: CartState = {
  items: [],
  itemsBySeller: [],
  summary: {
    subtotal: 0,
    itemCount: 0,
  },
  isLoading: false,
  isUpdating: false,
  error: null,
  lastUpdated: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetCart: (state) => {
      state.items = [];
      state.itemsBySeller = [];
      state.summary = { subtotal: 0, itemCount: 0 };
      state.lastUpdated = null;
    },
    // Optimistic update for quantity change
    optimisticUpdateQuantity: (state, action: PayloadAction<{ itemId: string; quantity: number }>) => {
      const item = state.items.find((i) => i.id === action.payload.itemId);
      if (item) {
        const oldQuantity = item.quantity;
        item.quantity = action.payload.quantity;
        
        // Update summary
        const priceDiff = (action.payload.quantity - oldQuantity) * item.unitPrice;
        state.summary.subtotal += priceDiff;
        state.summary.itemCount += (action.payload.quantity - oldQuantity);
        
        // Update itemsBySeller
        state.itemsBySeller = state.itemsBySeller.map((group) => ({
          ...group,
          items: group.items.map((i) => 
            i.id === action.payload.itemId 
              ? { ...i, quantity: action.payload.quantity }
              : i
          ),
          subtotal: group.items.reduce((sum, i) => 
            sum + (i.id === action.payload.itemId ? action.payload.quantity : i.quantity) * i.unitPrice, 
            0
          ),
        }));
      }
    },
    // Optimistic remove
    optimisticRemove: (state, action: PayloadAction<string>) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        state.summary.subtotal -= item.quantity * item.unitPrice;
        state.summary.itemCount -= item.quantity;
        state.items = state.items.filter((i) => i.id !== action.payload);
        
        // Update itemsBySeller
        state.itemsBySeller = state.itemsBySeller
          .map((group) => ({
            ...group,
            items: group.items.filter((i) => i.id !== action.payload),
            subtotal: group.items
              .filter((i) => i.id !== action.payload)
              .reduce((sum, i) => sum + i.quantity * i.unitPrice, 0),
          }))
          .filter((group) => group.items.length > 0);
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch Cart
    builder
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
        state.itemsBySeller = action.payload.itemsBySeller;
        state.summary = action.payload.summary;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Add to Cart
    builder
      .addCase(addToCart.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.isUpdating = false;
        // We'll refetch the cart to get the updated state
        // The item might be merged with existing item
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      });

    // Update Cart Item
    builder
      .addCase(updateCartItem.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.isUpdating = false;
        // Update local state
        const item = state.items.find((i) => i.id === action.payload.itemId);
        if (item && action.payload.updates.quantity !== undefined) {
          item.quantity = action.payload.updates.quantity;
        }
        if (item && action.payload.updates.note !== undefined) {
          item.note = action.payload.updates.note;
        }
        // Recalculate summary
        state.summary.subtotal = state.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
        state.summary.itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      });

    // Remove from Cart
    builder
      .addCase(removeFromCart.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.isUpdating = false;
        const removedItem = state.items.find((i) => i.id === action.payload);
        state.items = state.items.filter((i) => i.id !== action.payload);
        
        // Update summary
        if (removedItem) {
          state.summary.subtotal -= removedItem.quantity * removedItem.unitPrice;
          state.summary.itemCount -= removedItem.quantity;
        }
        
        // Update itemsBySeller
        state.itemsBySeller = state.itemsBySeller
          .map((group) => ({
            ...group,
            items: group.items.filter((i) => i.id !== action.payload),
            subtotal: group.items
              .filter((i) => i.id !== action.payload)
              .reduce((sum, i) => sum + i.quantity * i.unitPrice, 0),
          }))
          .filter((group) => group.items.length > 0);
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      });

    // Clear Cart
    builder
      .addCase(clearCart.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.isUpdating = false;
        state.items = [];
        state.itemsBySeller = [];
        state.summary = { subtotal: 0, itemCount: 0 };
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      });

    // Get Cart Count
    builder
      .addCase(getCartCount.fulfilled, (state, action) => {
        state.summary.itemCount = action.payload;
      });
  },
});

export const { clearError, resetCart, optimisticUpdateQuantity, optimisticRemove } = cartSlice.actions;
export default cartSlice.reducer;
