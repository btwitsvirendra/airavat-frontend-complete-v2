import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api, BackendCategory } from '../api';

// ============================================================================
// Types
// ============================================================================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  isActive: boolean;
  displayOrder: number;
  icon?: string;
  image?: string;
  children?: Category[];
  productCount?: number;
}

interface CategoriesState {
  items: Category[];
  rootCategories: Category[];
  currentCategory: Category | null;
  isLoading: boolean;
  error: string | null;
}

// ============================================================================
// Helper Functions
// ============================================================================

function transformCategory(category: BackendCategory): Category {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    description: category.description,
    parentId: category.parentId,
    isActive: category.isActive,
    displayOrder: category.displayOrder,
    icon: category.icon,
    image: category.image,
    children: category.children?.map(transformCategory),
    productCount: category.productCount,
  };
}

// ============================================================================
// Async Thunks
// ============================================================================

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (_, { rejectWithValue }) => {
    const response = await api.categories.getAll();
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch categories');
    }

    return (response.data || []).map(transformCategory);
  }
);

export const fetchRootCategories = createAsyncThunk(
  'categories/fetchRootCategories',
  async (_, { rejectWithValue }) => {
    const response = await api.categories.getRoot();
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch root categories');
    }

    return (response.data || []).map(transformCategory);
  }
);

export const fetchCategoryById = createAsyncThunk(
  'categories/fetchCategoryById',
  async (id: string, { rejectWithValue }) => {
    const response = await api.categories.getById(id);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Category not found');
    }

    return transformCategory(response.data);
  }
);

export const fetchCategoryBySlug = createAsyncThunk(
  'categories/fetchCategoryBySlug',
  async (slug: string, { rejectWithValue }) => {
    const response = await api.categories.getBySlug(slug);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Category not found');
    }

    return transformCategory(response.data);
  }
);

// ============================================================================
// Slice
// ============================================================================

const initialState: CategoriesState = {
  items: [],
  rootCategories: [],
  currentCategory: null,
  isLoading: false,
  error: null,
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentCategory: (state) => {
      state.currentCategory = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch All Categories
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Root Categories
    builder
      .addCase(fetchRootCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRootCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.rootCategories = action.payload;
      })
      .addCase(fetchRootCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Category By ID
    builder
      .addCase(fetchCategoryById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCategoryById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentCategory = action.payload;
      })
      .addCase(fetchCategoryById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Category By Slug
    builder
      .addCase(fetchCategoryBySlug.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCategoryBySlug.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentCategory = action.payload;
      })
      .addCase(fetchCategoryBySlug.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearCurrentCategory } = categoriesSlice.actions;
export default categoriesSlice.reducer;
