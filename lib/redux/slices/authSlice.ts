import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api, setAuthToken, setStoredUser, clearAuthData, getStoredUser, getAuthToken, BackendUser } from '../api';

// ============================================================================
// Types
// ============================================================================

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  phone?: string;
  role: string;
  isVerified: boolean;
  emailVerified: boolean;
  status: string;
  avatar?: string;
  language?: string;
  timezone?: string;
  twoFactorEnabled?: boolean;
  createdAt: string;
  updatedAt: string;
  business?: {
    id: string;
    businessName: string;
    displayName?: string;
    slug?: string;
    isVerified: boolean;
    canBuy: boolean;
    canSell: boolean;
    logo?: string;
    rating?: number;
  };
  // Frontend-specific
  roles: ('buyer' | 'seller')[];
  currentView: 'buyer' | 'seller';
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  requires2FA: boolean;
  currentView: 'buyer' | 'seller';
}

// ============================================================================
// Helper Functions
// ============================================================================

function transformUser(backendUser: BackendUser): AuthUser {
  const roles: ('buyer' | 'seller')[] = [];
  if (backendUser.business?.canBuy !== false) roles.push('buyer');
  if (backendUser.business?.canSell) roles.push('seller');
  if (roles.length === 0) roles.push('buyer'); // Default to buyer

  return {
    id: backendUser.id,
    email: backendUser.email,
    firstName: backendUser.firstName,
    lastName: backendUser.lastName,
    fullName: `${backendUser.firstName} ${backendUser.lastName}`,
    phone: backendUser.phone,
    role: backendUser.role,
    isVerified: backendUser.isVerified,
    emailVerified: backendUser.emailVerified,
    status: backendUser.status,
    avatar: backendUser.avatar,
    language: backendUser.language,
    timezone: backendUser.timezone,
    twoFactorEnabled: backendUser.twoFactorEnabled,
    createdAt: backendUser.createdAt,
    updatedAt: backendUser.updatedAt,
    business: backendUser.business ? {
      id: backendUser.business.id,
      businessName: backendUser.business.businessName,
      displayName: backendUser.business.displayName,
      slug: backendUser.business.slug,
      isVerified: backendUser.business.isVerified,
      canBuy: backendUser.business.canBuy,
      canSell: backendUser.business.canSell,
      logo: backendUser.business.logo,
      rating: backendUser.business.rating,
    } : undefined,
    roles,
    currentView: roles.includes('seller') ? 'seller' : 'buyer',
  };
}

// ============================================================================
// Async Thunks
// ============================================================================

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: { email: string; password: string; twoFactorCode?: string }, { rejectWithValue }) => {
    const response = await api.auth.login(credentials.email, credentials.password, credentials.twoFactorCode);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Login failed');
    }

    if (response.data?.requires2FA) {
      return { requires2FA: true };
    }

    if (response.data?.accessToken && response.data?.user) {
      setAuthToken(response.data.accessToken);
      setStoredUser(response.data.user);
      return {
        user: transformUser(response.data.user),
        token: response.data.accessToken,
      };
    }

    return rejectWithValue('Invalid response from server');
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    role?: 'BUYER' | 'SELLER' | 'BOTH';
  }, { rejectWithValue }) => {
    const response = await api.auth.register(userData);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Registration failed');
    }

    if (response.data?.accessToken && response.data?.user) {
      setAuthToken(response.data.accessToken);
      setStoredUser(response.data.user);
      return {
        user: transformUser(response.data.user),
        token: response.data.accessToken,
      };
    }

    return rejectWithValue('Invalid response from server');
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await api.auth.logout();
    } catch (error) {
      // Continue with logout even if API call fails
    }
    clearAuthData();
    return null;
  }
);

export const refreshUser = createAsyncThunk(
  'auth/refreshUser',
  async (_, { rejectWithValue }) => {
    const response = await api.auth.getCurrentUser();
    
    if (!response.success || !response.data?.user) {
      return rejectWithValue(response.error?.message || 'Failed to get user');
    }

    setStoredUser(response.data.user);
    return transformUser(response.data.user);
  }
);

export const initializeAuth = createAsyncThunk(
  'auth/initialize',
  async (_, { dispatch }) => {
    const token = getAuthToken();
    const storedUser = getStoredUser();

    if (token && storedUser) {
      // Try to refresh user data from server
      try {
        const response = await api.auth.getCurrentUser();
        if (response.success && response.data?.user) {
          setStoredUser(response.data.user);
          return {
            user: transformUser(response.data.user),
            token,
          };
        }
      } catch (error) {
        // If refresh fails, use stored data
      }
      
      // Use stored user if API call fails
      return {
        user: transformUser(storedUser),
        token,
      };
    }

    return null;
  }
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (data: { firstName?: string; lastName?: string; avatar?: string }, { rejectWithValue }) => {
    const response = await api.auth.updateProfile(data);
    
    if (!response.success || !response.data?.user) {
      return rejectWithValue(response.error?.message || 'Failed to update profile');
    }

    setStoredUser(response.data.user);
    return transformUser(response.data.user);
  }
);

export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async (data: { currentPassword: string; newPassword: string }, { rejectWithValue }) => {
    const response = await api.auth.changePassword(data.currentPassword, data.newPassword);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to change password');
    }

    return true;
  }
);

// ============================================================================
// Slice
// ============================================================================

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  error: null,
  requires2FA: false,
  currentView: 'buyer',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentView: (state, action: PayloadAction<'buyer' | 'seller'>) => {
      state.currentView = action.payload;
      if (state.user) {
        state.user.currentView = action.payload;
      }
      // Persist to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('airavat_current_view', action.payload);
      }
    },
    toggleView: (state) => {
      const newView = state.currentView === 'buyer' ? 'seller' : 'buyer';
      state.currentView = newView;
      if (state.user) {
        state.user.currentView = newView;
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('airavat_current_view', newView);
      }
    },
    clearRequires2FA: (state) => {
      state.requires2FA = false;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.requires2FA = false;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        if ('requires2FA' in action.payload && action.payload.requires2FA) {
          state.requires2FA = true;
        } else if ('user' in action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isAuthenticated = true;
          state.currentView = action.payload.user.currentView;
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Register
    builder
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.currentView = action.payload.user.currentView;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Logout
    builder
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.currentView = 'buyer';
      })
      .addCase(logout.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.currentView = 'buyer';
      });

    // Initialize Auth
    builder
      .addCase(initializeAuth.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isInitialized = true;
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isAuthenticated = true;
          // Restore view from localStorage
          if (typeof window !== 'undefined') {
            const savedView = localStorage.getItem('airavat_current_view');
            state.currentView = (savedView === 'seller' && action.payload.user.roles.includes('seller')) 
              ? 'seller' 
              : action.payload.user.currentView;
          } else {
            state.currentView = action.payload.user.currentView;
          }
        }
      })
      .addCase(initializeAuth.rejected, (state) => {
        state.isLoading = false;
        state.isInitialized = true;
      });

    // Refresh User
    builder
      .addCase(refreshUser.fulfilled, (state, action) => {
        state.user = action.payload;
      });

    // Update Profile
    builder
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, setCurrentView, toggleView, clearRequires2FA } = authSlice.actions;
export default authSlice.reducer;
