import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api, BackendBusiness } from '../api';

// ============================================================================
// Types
// ============================================================================

export interface Business {
  id: string;
  businessName: string;
  displayName?: string;
  slug?: string;
  description?: string;
  businessType?: string;
  gstNumber?: string;
  panNumber?: string;
  isVerified: boolean;
  verificationLevel?: string;
  canBuy: boolean;
  canSell: boolean;
  logo?: string;
  coverImage?: string;
  rating?: number;
  totalOrders?: number;
  responseTime?: string;
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    country?: string;
    pincode?: string;
  };
  contact?: {
    phone?: string;
    email?: string;
    website?: string;
  };
  createdAt?: string;
}

interface BusinessState {
  items: Business[];
  currentBusiness: Business | null;
  myBusiness: Business | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
  isLoading: boolean;
  error: string | null;
}

// ============================================================================
// Helper Functions
// ============================================================================

function transformBusiness(business: BackendBusiness): Business {
  return {
    id: business.id,
    businessName: business.businessName,
    displayName: business.displayName,
    slug: business.slug,
    description: business.description,
    businessType: business.businessType,
    gstNumber: business.gstNumber,
    panNumber: business.panNumber,
    isVerified: business.isVerified,
    verificationLevel: business.verificationLevel,
    canBuy: business.canBuy,
    canSell: business.canSell,
    logo: business.logo,
    rating: business.rating,
    totalOrders: business.totalOrders,
  };
}

// ============================================================================
// Async Thunks
// ============================================================================

export const fetchBusinesses = createAsyncThunk(
  'business/fetchBusinesses',
  async (params: { page?: number; limit?: number; type?: string; verified?: boolean } = {}, { rejectWithValue }) => {
    const response = await api.businesses.getAll(params);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch businesses');
    }

    return {
      businesses: (response.data || []).map(transformBusiness),
      pagination: response.pagination,
    };
  }
);

export const fetchBusinessById = createAsyncThunk(
  'business/fetchBusinessById',
  async (id: string, { rejectWithValue }) => {
    const response = await api.businesses.getById(id);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Business not found');
    }

    return transformBusiness(response.data);
  }
);

export const fetchBusinessBySlug = createAsyncThunk(
  'business/fetchBusinessBySlug',
  async (slug: string, { rejectWithValue }) => {
    const response = await api.businesses.getBySlug(slug);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Business not found');
    }

    return transformBusiness(response.data);
  }
);

export const createBusiness = createAsyncThunk(
  'business/createBusiness',
  async (data: any, { rejectWithValue }) => {
    const response = await api.businesses.create(data);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Failed to create business');
    }

    return transformBusiness(response.data);
  }
);

export const updateBusiness = createAsyncThunk(
  'business/updateBusiness',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    const response = await api.businesses.update(id, data);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Failed to update business');
    }

    return transformBusiness(response.data);
  }
);

export const searchBusinesses = createAsyncThunk(
  'business/searchBusinesses',
  async (query: string, { rejectWithValue }) => {
    const response = await api.search.businesses(query);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Search failed');
    }

    return (response.data || []).map(transformBusiness);
  }
);

// ============================================================================
// Slice
// ============================================================================

const initialState: BusinessState = {
  items: [],
  currentBusiness: null,
  myBusiness: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
    hasMore: false,
  },
  isLoading: false,
  error: null,
};

const businessSlice = createSlice({
  name: 'business',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentBusiness: (state) => {
      state.currentBusiness = null;
    },
    setMyBusiness: (state, action) => {
      state.myBusiness = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Fetch Businesses
    builder
      .addCase(fetchBusinesses.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBusinesses.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.businesses;
        if (action.payload.pagination) {
          state.pagination = action.payload.pagination;
        }
      })
      .addCase(fetchBusinesses.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Business By ID
    builder
      .addCase(fetchBusinessById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBusinessById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBusiness = action.payload;
      })
      .addCase(fetchBusinessById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Business By Slug
    builder
      .addCase(fetchBusinessBySlug.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBusinessBySlug.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBusiness = action.payload;
      })
      .addCase(fetchBusinessBySlug.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Create Business
    builder
      .addCase(createBusiness.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createBusiness.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myBusiness = action.payload;
      })
      .addCase(createBusiness.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Update Business
    builder
      .addCase(updateBusiness.fulfilled, (state, action) => {
        if (state.myBusiness?.id === action.payload.id) {
          state.myBusiness = action.payload;
        }
        if (state.currentBusiness?.id === action.payload.id) {
          state.currentBusiness = action.payload;
        }
      });

    // Search Businesses
    builder
      .addCase(searchBusinesses.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchBusinesses.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(searchBusinesses.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearCurrentBusiness, setMyBusiness } = businessSlice.actions;
export default businessSlice.reducer;
