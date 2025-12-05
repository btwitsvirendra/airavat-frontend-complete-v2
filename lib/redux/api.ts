/**
 * Airavat API Client
 * Matches backend API endpoints exactly
 * Backend: Node.js + Express + Prisma
 * Base URL: /api/v1
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';

// ============================================================================
// Types
// ============================================================================

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

export interface LoginResponse {
  user: BackendUser;
  accessToken: string;
  requires2FA?: boolean;
}

export interface BackendUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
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
  business?: BackendBusiness;
}

export interface BackendBusiness {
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
  rating?: number;
  totalOrders?: number;
}

export interface BackendProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  specifications?: any;
  basePrice: number;
  minOrderQuantity: number;
  maxOrderQuantity?: number;
  stockQuantity: number;
  status: string;
  isFeatured: boolean;
  images: string[];
  categoryId: string;
  category?: BackendCategory;
  businessId: string;
  business?: BackendBusiness;
  variants?: BackendProductVariant[];
  createdAt: string;
  updatedAt: string;
}

export interface BackendProductVariant {
  id: string;
  productId: string;
  sku: string;
  variantName?: string;
  attributes?: any;
  basePrice: number;
  stockQuantity: number;
  isActive: boolean;
  images?: string[];
  pricingTiers?: BackendPricingTier[];
}

export interface BackendPricingTier {
  id: string;
  variantId: string;
  minQuantity: number;
  maxQuantity?: number;
  unitPrice: number;
}

export interface BackendCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  isActive: boolean;
  displayOrder: number;
  icon?: string;
  image?: string;
  children?: BackendCategory[];
  productCount?: number;
}

export interface BackendCartItem {
  id: string;
  cartId: string;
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
    business: { id: string; businessName: string; slug: string };
  };
  variant: {
    id: string;
    sku: string;
    variantName?: string;
    attributes?: any;
    basePrice: number;
    stockQuantity: number;
    images?: string[];
  };
}

export interface BackendCart {
  id: string;
  businessId?: string;
  sessionId?: string;
  items: BackendCartItem[];
  expiresAt?: string;
}

// ============================================================================
// Token Management
// ============================================================================

let accessToken: string | null = null;

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return accessToken;
  return localStorage.getItem('auth_token') || accessToken;
}

export function setAuthToken(token: string | null): void {
  accessToken = token;
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem('auth_token', token);
  } else {
    localStorage.removeItem('auth_token');
  }
}

export function getStoredUser(): BackendUser | null {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem('auth_user');
  return user ? JSON.parse(user) : null;
}

export function setStoredUser(user: BackendUser | null): void {
  if (typeof window === 'undefined') return;
  if (user) {
    localStorage.setItem('auth_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('auth_user');
  }
}

export function clearAuthData(): void {
  accessToken = null;
  if (typeof window === 'undefined') return;
  localStorage.removeItem('auth_token');
  localStorage.removeItem('auth_user');
  localStorage.removeItem('cart_session_id');
}

export function getCartSessionId(): string {
  if (typeof window === 'undefined') return '';
  let sessionId = localStorage.getItem('cart_session_id');
  if (!sessionId) {
    sessionId = `guest_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem('cart_session_id', sessionId);
  }
  return sessionId;
}

// ============================================================================
// API Request Helper
// ============================================================================

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getAuthToken();
  const url = `${API_BASE_URL}${endpoint}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include',
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: {
          code: data.error?.code || `HTTP_${response.status}`,
          message: data.error?.message || data.message || `Request failed with status ${response.status}`,
          details: data.error?.details,
        },
      };
    }

    return data;
  } catch (error) {
    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message: error instanceof Error ? error.message : 'Network request failed',
      },
    };
  }
}

// ============================================================================
// API Client
// ============================================================================

export const api = {
  // ==========================================================================
  // AUTH - /api/v1/auth/*
  // ==========================================================================
  auth: {
    register: (data: {
      email: string;
      password: string;
      firstName: string;
      lastName: string;
      phone?: string;
      role?: 'BUYER' | 'SELLER' | 'BOTH';
    }) => apiRequest<LoginResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

    login: (email: string, password: string, twoFactorCode?: string) =>
      apiRequest<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password, twoFactorCode }),
      }),

    loginWithOTP: (phone: string, otp: string) =>
      apiRequest<LoginResponse>('/auth/login/otp', {
        method: 'POST',
        body: JSON.stringify({ phone, otp }),
      }),

    sendOTP: (data: { phone?: string; email?: string; purpose?: string }) =>
      apiRequest<{ sent: boolean; expiresIn: number }>('/auth/otp/send', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    verifyOTP: (data: { phone?: string; email?: string; otp: string; purpose?: string }) =>
      apiRequest<{ verified: boolean }>('/auth/otp/verify', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    getCurrentUser: () => apiRequest<{ user: BackendUser }>('/auth/me'),

    updateProfile: (data: { firstName?: string; lastName?: string; avatar?: string; language?: string; timezone?: string }) =>
      apiRequest<{ user: BackendUser }>('/auth/me', {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),

    refreshToken: () => apiRequest<{ accessToken: string }>('/auth/refresh-token', { method: 'POST' }),

    forgotPassword: (email: string) =>
      apiRequest('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      }),

    resetPassword: (token: string, password: string) =>
      apiRequest('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, password }),
      }),

    changePassword: (currentPassword: string, newPassword: string) =>
      apiRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      }),

    logout: () => apiRequest('/auth/logout', { method: 'POST' }),

    logoutAll: () => apiRequest('/auth/logout-all', { method: 'POST' }),

    getSessions: () => apiRequest<{ sessions: any[] }>('/auth/sessions'),

    revokeSession: (sessionId: string) =>
      apiRequest(`/auth/sessions/${sessionId}`, { method: 'DELETE' }),

    enable2FA: () => apiRequest<{ secret: string; qrCode: string }>('/auth/2fa/enable', { method: 'POST' }),

    verify2FA: (code: string) =>
      apiRequest('/auth/2fa/verify', {
        method: 'POST',
        body: JSON.stringify({ code }),
      }),

    disable2FA: (password: string, code: string) =>
      apiRequest('/auth/2fa/disable', {
        method: 'POST',
        body: JSON.stringify({ password, code }),
      }),
  },

  // ==========================================================================
  // PRODUCTS - /api/v1/products/*
  // ==========================================================================
  products: {
    getAll: (params?: {
      page?: number;
      limit?: number;
      category?: string;
      categorySlug?: string;
      search?: string;
      minPrice?: number;
      maxPrice?: number;
      sort?: string;
      businessId?: string;
      status?: string;
    }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            query.append(key, String(value));
          }
        });
      }
      return apiRequest<BackendProduct[]>(`/products?${query.toString()}`);
    },

    getById: (id: string) => apiRequest<BackendProduct>(`/products/${id}`),

    getBySlug: (slug: string) => apiRequest<BackendProduct>(`/products/slug/${slug}`),

    getByCategory: (categorySlug: string, params?: { page?: number; limit?: number }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest<BackendProduct[]>(`/products/category/${categorySlug}?${query.toString()}`);
    },

    getSimilar: (id: string) => apiRequest<BackendProduct[]>(`/products/${id}/similar`),

    getVariants: (id: string) => apiRequest<BackendProductVariant[]>(`/products/${id}/variants`),

    getReviews: (id: string, params?: { page?: number; limit?: number }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest(`/products/${id}/reviews?${query.toString()}`);
    },

    getMyProducts: (params?: { page?: number; limit?: number; status?: string }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest<BackendProduct[]>(`/products/seller/my-products?${query.toString()}`);
    },

    create: (data: any) => apiRequest<BackendProduct>('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

    update: (id: string, data: any) => apiRequest<BackendProduct>(`/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

    delete: (id: string) => apiRequest(`/products/${id}`, { method: 'DELETE' }),

    updateStatus: (id: string, status: string) =>
      apiRequest(`/products/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }),

    duplicate: (id: string) => apiRequest<BackendProduct>(`/products/${id}/duplicate`, { method: 'POST' }),
  },

  // ==========================================================================
  // CART - /api/v1/cart/*
  // ==========================================================================
  cart: {
    get: (sessionId?: string) => {
      const query = sessionId ? `?sessionId=${sessionId}` : '';
      return apiRequest<{
        cart: BackendCart | null;
        items: BackendCartItem[];
        itemsBySeller: any[];
        summary: { subtotal: number; itemCount: number };
      }>(`/cart${query}`);
    },

    add: (data: { variantId: string; quantity?: number; note?: string; sessionId?: string }) =>
      apiRequest<{ cartItem: BackendCartItem }>('/cart/add', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    update: (itemId: string, data: { quantity?: number; note?: string }) =>
      apiRequest<{ cartItem: BackendCartItem }>(`/cart/items/${itemId}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),

    remove: (itemId: string) => apiRequest(`/cart/items/${itemId}`, { method: 'DELETE' }),

    clear: () => apiRequest('/cart/clear', { method: 'DELETE' }),

    getCount: () => apiRequest<{ count: number }>('/cart/count'),

    merge: (sessionId: string) => apiRequest('/cart/merge', {
      method: 'POST',
      body: JSON.stringify({ sessionId }),
    }),
  },

  // ==========================================================================
  // CATEGORIES - /api/v1/categories/*
  // ==========================================================================
  categories: {
    getAll: () => apiRequest<BackendCategory[]>('/categories'),
    getById: (id: string) => apiRequest<BackendCategory>(`/categories/${id}`),
    getRoot: () => apiRequest<BackendCategory[]>('/categories/root'),
    getBySlug: (slug: string) => apiRequest<BackendCategory>(`/categories/slug/${slug}`),
  },

  // ==========================================================================
  // BUSINESSES - /api/v1/businesses/*
  // ==========================================================================
  businesses: {
    getAll: (params?: { page?: number; limit?: number; type?: string; verified?: boolean }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest<BackendBusiness[]>(`/businesses?${query.toString()}`);
    },

    getById: (id: string) => apiRequest<BackendBusiness>(`/businesses/${id}`),

    getBySlug: (slug: string) => apiRequest<BackendBusiness>(`/businesses/slug/${slug}`),

    create: (data: any) => apiRequest<BackendBusiness>('/businesses', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

    update: (id: string, data: any) => apiRequest<BackendBusiness>(`/businesses/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

    getProducts: (id: string, params?: { page?: number; limit?: number }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest<BackendProduct[]>(`/businesses/${id}/products?${query.toString()}`);
    },
  },

  // ==========================================================================
  // ORDERS - /api/v1/orders/*
  // ==========================================================================
  orders: {
    getAll: (params?: { page?: number; limit?: number; status?: string; role?: 'buyer' | 'seller' }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest(`/orders?${query.toString()}`);
    },

    getById: (id: string) => apiRequest(`/orders/${id}`),

    create: (data: {
      shippingAddressId: string;
      billingAddressId?: string;
      notes?: string;
      paymentMethod?: string;
    }) => apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

    updateStatus: (id: string, status: string, notes?: string) =>
      apiRequest(`/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status, notes }),
      }),

    cancel: (id: string, reason?: string) =>
      apiRequest(`/orders/${id}/cancel`, {
        method: 'POST',
        body: JSON.stringify({ reason }),
      }),
  },

  // ==========================================================================
  // RFQ - /api/v1/rfq/*
  // ==========================================================================
  rfq: {
    getAll: (params?: { page?: number; limit?: number; status?: string }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest(`/rfq?${query.toString()}`);
    },

    getById: (id: string) => apiRequest(`/rfq/${id}`),

    create: (data: any) => apiRequest('/rfq', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

    submitQuote: (rfqId: string, data: any) =>
      apiRequest(`/rfq/${rfqId}/quotes`, {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    acceptQuote: (rfqId: string, quoteId: string) =>
      apiRequest(`/rfq/${rfqId}/quotes/${quoteId}/accept`, { method: 'POST' }),

    rejectQuote: (rfqId: string, quoteId: string, reason?: string) =>
      apiRequest(`/rfq/${rfqId}/quotes/${quoteId}/reject`, {
        method: 'POST',
        body: JSON.stringify({ reason }),
      }),
  },

  // ==========================================================================
  // CHAT - /api/v1/chat/*
  // ==========================================================================
  chat: {
    getOrCreateConversation: (data: {
      buyerBusinessId: string;
      sellerBusinessId: string;
      productId?: string;
      rfqId?: string;
      orderId?: string;
    }) => apiRequest('/chat/conversations', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

    getConversations: (businessId: string) =>
      apiRequest(`/chat/conversations/business/${businessId}`),

    getMessages: (conversationId: string, params?: { page?: number; limit?: number }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest(`/chat/conversations/${conversationId}/messages?${query.toString()}`);
    },

    sendMessage: (data: {
      conversationId: string;
      messageType?: string;
      content?: string;
      metadata?: any;
    }) => apiRequest('/chat/messages', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

    markAsRead: (conversationId: string) =>
      apiRequest(`/chat/conversations/${conversationId}/read`, { method: 'POST' }),
  },

  // ==========================================================================
  // SEARCH - /api/v1/search/*
  // ==========================================================================
  search: {
    products: (query: string, filters?: any) => {
      const params = new URLSearchParams({ q: query });
      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            params.append(key, String(value));
          }
        });
      }
      return apiRequest<BackendProduct[]>(`/search/products?${params.toString()}`);
    },

    businesses: (query: string) =>
      apiRequest<BackendBusiness[]>(`/search/businesses?q=${encodeURIComponent(query)}`),

    suggestions: (query: string) =>
      apiRequest<string[]>(`/search/suggestions?q=${encodeURIComponent(query)}`),
  },

  // ==========================================================================
  // WISHLIST - /api/v1/wishlist/*
  // ==========================================================================
  wishlist: {
    get: () => apiRequest<BackendProduct[]>('/wishlist'),

    add: (productId: string) => apiRequest('/wishlist', {
      method: 'POST',
      body: JSON.stringify({ productId }),
    }),

    remove: (productId: string) => apiRequest(`/wishlist/${productId}`, { method: 'DELETE' }),

    check: (productId: string) => apiRequest<{ isInWishlist: boolean }>(`/wishlist/check/${productId}`),
  },

  // ==========================================================================
  // REVIEWS - /api/v1/reviews/*
  // ==========================================================================
  reviews: {
    getForProduct: (productId: string, params?: { page?: number; limit?: number }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest(`/reviews/product/${productId}?${query.toString()}`);
    },

    create: (data: {
      productId: string;
      orderId?: string;
      rating: number;
      title?: string;
      content?: string;
      images?: string[];
    }) => apiRequest('/reviews', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

    update: (id: string, data: { rating?: number; title?: string; content?: string }) =>
      apiRequest(`/reviews/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),

    delete: (id: string) => apiRequest(`/reviews/${id}`, { method: 'DELETE' }),
  },

  // ==========================================================================
  // NOTIFICATIONS - /api/v1/notifications/*
  // ==========================================================================
  notifications: {
    getAll: (params?: { page?: number; limit?: number; unreadOnly?: boolean }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest(`/notifications?${query.toString()}`);
    },

    markAsRead: (id: string) => apiRequest(`/notifications/${id}/read`, { method: 'PATCH' }),

    markAllAsRead: () => apiRequest('/notifications/read-all', { method: 'PATCH' }),

    getUnreadCount: () => apiRequest<{ count: number }>('/notifications/unread-count'),
  },

  // ==========================================================================
  // UPLOADS - /api/v1/uploads/*
  // ==========================================================================
  uploads: {
    upload: async (file: File, type: string = 'image') => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      const token = getAuthToken();
      const response = await fetch(`${API_BASE_URL}/uploads`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
        credentials: 'include',
      });

      return response.json();
    },

    uploadMultiple: async (files: File[], type: string = 'image') => {
      const formData = new FormData();
      files.forEach((file) => formData.append('files', file));
      formData.append('type', type);

      const token = getAuthToken();
      const response = await fetch(`${API_BASE_URL}/uploads/multiple`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
        credentials: 'include',
      });

      return response.json();
    },
  },

  // ==========================================================================
  // WALLET - /api/v1/wallet/*
  // ==========================================================================
  wallet: {
    get: () => apiRequest('/wallet'),

    getTransactions: (params?: { page?: number; limit?: number; type?: string }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, String(value));
        });
      }
      return apiRequest(`/wallet/transactions?${query.toString()}`);
    },
  },

  // ==========================================================================
  // ANALYTICS - /api/v1/analytics/*
  // ==========================================================================
  analytics: {
    getSellerDashboard: () => apiRequest('/analytics/seller/dashboard'),
    getBuyerDashboard: () => apiRequest('/analytics/buyer/dashboard'),
  },
};

// Export constants
export const SOCKET_IO_URL = SOCKET_URL;
export const API_URL = API_BASE_URL;

export default api;
