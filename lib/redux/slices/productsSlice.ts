import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api, BackendProduct } from '../api';

// ============================================================================
// Types
// ============================================================================

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  specifications?: Record<string, any>;
  basePrice: number;
  minOrderQuantity: number;
  maxOrderQuantity?: number;
  stockQuantity: number;
  status: string;
  isFeatured: boolean;
  images: string[];
  categoryId: string;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  businessId: string;
  business?: {
    id: string;
    businessName: string;
    displayName?: string;
    slug?: string;
    isVerified: boolean;
    logo?: string;
    rating?: number;
  };
  variants?: ProductVariant[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  sku: string;
  variantName?: string;
  attributes?: Record<string, any>;
  basePrice: number;
  stockQuantity: number;
  isActive: boolean;
  images?: string[];
  pricingTiers?: {
    id: string;
    minQuantity: number;
    maxQuantity?: number;
    unitPrice: number;
  }[];
}

interface ProductsState {
  items: Product[];
  currentProduct: Product | null;
  similarProducts: Product[];
  myProducts: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
  filters: {
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    sort?: string;
  };
  isLoading: boolean;
  isLoadingMore: boolean;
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
    variants: product.variants?.map((v) => ({
      id: v.id,
      productId: v.productId,
      sku: v.sku,
      variantName: v.variantName,
      attributes: v.attributes,
      basePrice: v.basePrice,
      stockQuantity: v.stockQuantity,
      isActive: v.isActive,
      images: v.images,
      pricingTiers: v.pricingTiers,
    })),
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

// ============================================================================
// Async Thunks
// ============================================================================

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params: {
    page?: number;
    limit?: number;
    category?: string;
    categorySlug?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    sort?: string;
    businessId?: string;
    reset?: boolean;
  } = {}, { rejectWithValue }) => {
    const response = await api.products.getAll(params);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch products');
    }

    return {
      products: (response.data || []).map(transformProduct),
      pagination: response.pagination || {
        page: params.page || 1,
        limit: params.limit || 20,
        total: 0,
        totalPages: 0,
        hasMore: false,
      },
      reset: params.reset ?? true,
    };
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: string, { rejectWithValue }) => {
    const response = await api.products.getById(id);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Product not found');
    }

    return transformProduct(response.data);
  }
);

export const fetchProductBySlug = createAsyncThunk(
  'products/fetchProductBySlug',
  async (slug: string, { rejectWithValue }) => {
    const response = await api.products.getBySlug(slug);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Product not found');
    }

    return transformProduct(response.data);
  }
);

export const fetchSimilarProducts = createAsyncThunk(
  'products/fetchSimilarProducts',
  async (productId: string, { rejectWithValue }) => {
    const response = await api.products.getSimilar(productId);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch similar products');
    }

    return (response.data || []).map(transformProduct);
  }
);

export const fetchMyProducts = createAsyncThunk(
  'products/fetchMyProducts',
  async (params: { page?: number; limit?: number; status?: string } = {}, { rejectWithValue }) => {
    const response = await api.products.getMyProducts(params);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch your products');
    }

    return {
      products: (response.data || []).map(transformProduct),
      pagination: response.pagination,
    };
  }
);

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (data: any, { rejectWithValue }) => {
    const response = await api.products.create(data);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Failed to create product');
    }

    return transformProduct(response.data);
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    const response = await api.products.update(id, data);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Failed to update product');
    }

    return transformProduct(response.data);
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id: string, { rejectWithValue }) => {
    const response = await api.products.delete(id);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to delete product');
    }

    return id;
  }
);

export const searchProducts = createAsyncThunk(
  'products/searchProducts',
  async ({ query, filters }: { query: string; filters?: any }, { rejectWithValue }) => {
    const response = await api.search.products(query, filters);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Search failed');
    }

    return {
      products: (response.data || []).map(transformProduct),
      pagination: response.pagination,
    };
  }
);

// ============================================================================
// Slice
// ============================================================================

const initialState: ProductsState = {
  items: [],
  currentProduct: null,
  similarProducts: [],
  myProducts: [],
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
    hasMore: false,
  },
  filters: {},
  isLoading: false,
  isLoadingMore: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
      state.similarProducts = [];
    },
    setFilters: (state, action: PayloadAction<ProductsState['filters']>) => {
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {};
    },
    resetProducts: (state) => {
      state.items = [];
      state.pagination = {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
        hasMore: false,
      };
    },
  },
  extraReducers: (builder) => {
    // Fetch Products
    builder
      .addCase(fetchProducts.pending, (state, action) => {
        if (action.meta.arg.reset !== false) {
          state.isLoading = true;
        } else {
          state.isLoadingMore = true;
        }
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isLoadingMore = false;
        if (action.payload.reset) {
          state.items = action.payload.products;
        } else {
          state.items = [...state.items, ...action.payload.products];
        }
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.isLoadingMore = false;
        state.error = action.payload as string;
      });

    // Fetch Product By ID
    builder
      .addCase(fetchProductById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Product By Slug
    builder
      .addCase(fetchProductBySlug.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProductBySlug.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductBySlug.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Similar Products
    builder
      .addCase(fetchSimilarProducts.fulfilled, (state, action) => {
        state.similarProducts = action.payload;
      });

    // Fetch My Products
    builder
      .addCase(fetchMyProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myProducts = action.payload.products;
      })
      .addCase(fetchMyProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Create Product
    builder
      .addCase(createProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myProducts = [action.payload, ...state.myProducts];
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Update Product
    builder
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.myProducts.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.myProducts[index] = action.payload;
        }
        if (state.currentProduct?.id === action.payload.id) {
          state.currentProduct = action.payload;
        }
      });

    // Delete Product
    builder
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.myProducts = state.myProducts.filter((p) => p.id !== action.payload);
        state.items = state.items.filter((p) => p.id !== action.payload);
      });

    // Search Products
    builder
      .addCase(searchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.products;
        if (action.payload.pagination) {
          state.pagination = action.payload.pagination;
        }
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearCurrentProduct, setFilters, clearFilters, resetProducts } = productsSlice.actions;
export default productsSlice.reducer;
