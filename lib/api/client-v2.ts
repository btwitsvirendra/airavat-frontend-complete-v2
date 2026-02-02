/**
 * Airavat API Client v2
 * Corrected to match backend API endpoints exactly
 * Backend base: /api/v1
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';

// ============================================================================
// AUTH TOKEN MANAGEMENT
// ============================================================================

function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
}

export function setAuthToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('auth_token', token);
}

export function removeAuthToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('auth_token');
  localStorage.removeItem('auth_user');
}

export function setAuthUser(user: any): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('auth_user', JSON.stringify(user));
}

export function getAuthUser(): any | null {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem('auth_user');
  return user ? JSON.parse(user) : null;
}

// ============================================================================
// API REQUEST HELPER
// ============================================================================

interface ApiResponse<T = any> {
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
      credentials: 'include', // For cookies (refreshToken)
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: {
          code: data.error?.code || 'REQUEST_FAILED',
          message: data.error?.message || data.message || `HTTP ${response.status}`,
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
// API CLIENT
// ============================================================================

export const apiClient = {
  // ==========================================================================
  // AUTH - Backend: /api/v1/auth/*
  // ==========================================================================
  auth: {
    /**
     * Register new user
     * POST /api/v1/auth/register
     * Body: { email, phone, password, firstName, lastName, role }
     * Response: { success, data: { user, accessToken } }
     */
    register: async (userData: {
      email: string;
      phone?: string;
      password: string;
      firstName: string;
      lastName: string;
      role?: 'BUYER' | 'SELLER' | 'BOTH';
    }) => {
      const response = await apiRequest<{ user: any; accessToken: string }>(
        '/auth/register',
        {
          method: 'POST',
          body: JSON.stringify(userData),
        }
      );
      
      if (response.success && response.data) {
        setAuthToken(response.data.accessToken);
        setAuthUser(response.data.user);
      }
      
      return response;
    },

    /**
     * Login with email/password
     * POST /api/v1/auth/login
     * Body: { email, password, twoFactorCode? }
     * Response: { success, data: { user, accessToken } } or { requires2FA: true }
     */
    login: async (email: string, password: string, twoFactorCode?: string) => {
      const response = await apiRequest<{ user: any; accessToken: string; requires2FA?: boolean }>(
        '/auth/login',
        {
          method: 'POST',
          body: JSON.stringify({ email, password, twoFactorCode }),
        }
      );
      
      if (response.success && response.data?.accessToken) {
        setAuthToken(response.data.accessToken);
        setAuthUser(response.data.user);
      }
      
      return response;
    },

    /**
     * Login with phone OTP
     * POST /api/v1/auth/login/otp
     */
    loginWithOTP: async (phone: string, otp: string) => {
      const response = await apiRequest<{ user: any; accessToken: string }>(
        '/auth/login/otp',
        {
          method: 'POST',
          body: JSON.stringify({ phone, otp }),
        }
      );
      
      if (response.success && response.data) {
        setAuthToken(response.data.accessToken);
        setAuthUser(response.data.user);
      }
      
      return response;
    },

    /**
     * Send OTP
     * POST /api/v1/auth/otp/send
     */
    sendOTP: async (identifier: { phone?: string; email?: string }, purpose = 'login') => {
      return apiRequest('/auth/otp/send', {
        method: 'POST',
        body: JSON.stringify({ ...identifier, purpose }),
      });
    },

    /**
     * Verify OTP
     * POST /api/v1/auth/otp/verify
     */
    verifyOTP: async (identifier: { phone?: string; email?: string }, otp: string, purpose = 'login') => {
      return apiRequest('/auth/otp/verify', {
        method: 'POST',
        body: JSON.stringify({ ...identifier, otp, purpose }),
      });
    },

    /**
     * Get current user
     * GET /api/v1/auth/me
     */
    getCurrentUser: async () => {
      return apiRequest<{ user: any }>('/auth/me');
    },

    /**
     * Update profile
     * PATCH /api/v1/auth/me
     */
    updateProfile: async (updates: { firstName?: string; lastName?: string; avatar?: string }) => {
      return apiRequest<{ user: any }>('/auth/me', {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
    },

    /**
     * Refresh token
     * POST /api/v1/auth/refresh-token
     */
    refreshToken: async () => {
      const response = await apiRequest<{ accessToken: string }>('/auth/refresh-token', {
        method: 'POST',
      });
      
      if (response.success && response.data) {
        setAuthToken(response.data.accessToken);
      }
      
      return response;
    },

    /**
     * Forgot password
     * POST /api/v1/auth/forgot-password
     */
    forgotPassword: async (email: string) => {
      return apiRequest('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    },

    /**
     * Reset password
     * POST /api/v1/auth/reset-password
     */
    resetPassword: async (token: string, password: string) => {
      return apiRequest('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, password }),
      });
    },

    /**
     * Change password
     * POST /api/v1/auth/change-password
     */
    changePassword: async (currentPassword: string, newPassword: string) => {
      return apiRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
    },

    /**
     * Logout
     * POST /api/v1/auth/logout
     */
    logout: async () => {
      const response = await apiRequest('/auth/logout', { method: 'POST' });
      removeAuthToken();
      return response;
    },

    /**
     * Logout from all devices
     * POST /api/v1/auth/logout-all
     */
    logoutAll: async () => {
      const response = await apiRequest('/auth/logout-all', { method: 'POST' });
      removeAuthToken();
      return response;
    },

    /**
     * Get active sessions
     * GET /api/v1/auth/sessions
     */
    getSessions: async () => {
      return apiRequest<{ sessions: any[] }>('/auth/sessions');
    },

    /**
     * Enable 2FA
     * POST /api/v1/auth/2fa/enable
     */
    enable2FA: async () => {
      return apiRequest<{ secret: string; qrCode: string }>('/auth/2fa/enable', {
        method: 'POST',
      });
    },

    /**
     * Verify 2FA
     * POST /api/v1/auth/2fa/verify
     */
    verify2FA: async (code: string) => {
      return apiRequest('/auth/2fa/verify', {
        method: 'POST',
        body: JSON.stringify({ code }),
      });
    },
  },

  // ==========================================================================
  // PRODUCTS - Backend: /api/v1/products/*
  // ==========================================================================
  products: {
    /**
     * Get all products (with filters)
     * GET /api/v1/products
     */
    getAll: async (params?: {
      page?: number;
      limit?: number;
      category?: string;
      minPrice?: number;
      maxPrice?: number;
      search?: string;
      sort?: string;
      businessId?: string;
    }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/products?${query.toString()}`);
    },

    /**
     * Get product by ID
     * GET /api/v1/products/:productId
     */
    getById: async (productId: string) => {
      return apiRequest(`/products/${productId}`);
    },

    /**
     * Get product by slug
     * GET /api/v1/products/slug/:slug
     */
    getBySlug: async (slug: string) => {
      return apiRequest(`/products/slug/${slug}`);
    },

    /**
     * Get products by category
     * GET /api/v1/products/category/:categorySlug
     */
    getByCategory: async (categorySlug: string, params?: { page?: number; limit?: number }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/products/category/${categorySlug}?${query.toString()}`);
    },

    /**
     * Get similar products
     * GET /api/v1/products/:productId/similar
     */
    getSimilar: async (productId: string) => {
      return apiRequest(`/products/${productId}/similar`);
    },

    /**
     * Get product variants
     * GET /api/v1/products/:productId/variants
     */
    getVariants: async (productId: string) => {
      return apiRequest(`/products/${productId}/variants`);
    },

    /**
     * Get product reviews
     * GET /api/v1/products/:productId/reviews
     */
    getReviews: async (productId: string) => {
      return apiRequest(`/products/${productId}/reviews`);
    },

    /**
     * Get my products (seller)
     * GET /api/v1/products/seller/my-products
     */
    getMyProducts: async (params?: { page?: number; limit?: number; status?: string }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/products/seller/my-products?${query.toString()}`);
    },

    /**
     * Create product (seller)
     * POST /api/v1/products
     */
    create: async (productData: any) => {
      return apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify(productData),
      });
    },

    /**
     * Update product (seller)
     * PATCH /api/v1/products/:productId
     */
    update: async (productId: string, productData: any) => {
      return apiRequest(`/products/${productId}`, {
        method: 'PATCH',
        body: JSON.stringify(productData),
      });
    },

    /**
     * Delete product (seller)
     * DELETE /api/v1/products/:productId
     */
    delete: async (productId: string) => {
      return apiRequest(`/products/${productId}`, {
        method: 'DELETE',
      });
    },

    /**
     * Update product status
     * PATCH /api/v1/products/:productId/status
     */
    updateStatus: async (productId: string, status: string) => {
      return apiRequest(`/products/${productId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    },

    /**
     * Duplicate product
     * POST /api/v1/products/:productId/duplicate
     */
    duplicate: async (productId: string) => {
      return apiRequest(`/products/${productId}/duplicate`, {
        method: 'POST',
      });
    },
  },

  // ==========================================================================
  // CART - Backend: /api/v1/cart/*
  // ==========================================================================
  cart: {
    /**
     * Get cart
     * GET /api/v1/cart
     */
    get: async (sessionId?: string) => {
      const query = sessionId ? `?sessionId=${sessionId}` : '';
      return apiRequest(`/cart${query}`);
    },

    /**
     * Add to cart
     * POST /api/v1/cart/add
     */
    add: async (item: {
      variantId: string;
      quantity?: number;
      note?: string;
      sessionId?: string;
    }) => {
      return apiRequest('/cart/add', {
        method: 'POST',
        body: JSON.stringify(item),
      });
    },

    /**
     * Update cart item
     * PATCH /api/v1/cart/items/:itemId
     */
    update: async (itemId: string, updates: { quantity?: number; note?: string }) => {
      return apiRequest(`/cart/items/${itemId}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
    },

    /**
     * Remove from cart
     * DELETE /api/v1/cart/items/:itemId
     */
    remove: async (itemId: string) => {
      return apiRequest(`/cart/items/${itemId}`, {
        method: 'DELETE',
      });
    },

    /**
     * Clear cart
     * DELETE /api/v1/cart/clear
     */
    clear: async () => {
      return apiRequest('/cart/clear', {
        method: 'DELETE',
      });
    },

    /**
     * Get cart count
     * GET /api/v1/cart/count
     */
    getCount: async () => {
      return apiRequest<{ count: number }>('/cart/count');
    },

    /**
     * Merge guest cart after login
     * POST /api/v1/cart/merge
     */
    merge: async (sessionId: string) => {
      return apiRequest('/cart/merge', {
        method: 'POST',
        body: JSON.stringify({ sessionId }),
      });
    },
  },

  // ==========================================================================
  // CATEGORIES - Backend: /api/v1/categories/*
  // ==========================================================================
  categories: {
    /**
     * Get all categories
     * GET /api/v1/categories
     */
    getAll: async () => {
      return apiRequest('/categories');
    },

    /**
     * Get category by ID
     * GET /api/v1/categories/:categoryId
     */
    getById: async (categoryId: string) => {
      return apiRequest(`/categories/${categoryId}`);
    },

    /**
     * Get root categories
     * GET /api/v1/categories/root
     */
    getRoot: async () => {
      return apiRequest('/categories/root');
    },
  },

  // ==========================================================================
  // BUSINESS - Backend: /api/v1/businesses/*
  // ==========================================================================
  businesses: {
    /**
     * Get all businesses
     * GET /api/v1/businesses
     */
    getAll: async (params?: { page?: number; limit?: number; type?: string }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/businesses?${query.toString()}`);
    },

    /**
     * Get business by ID
     * GET /api/v1/businesses/:businessId
     */
    getById: async (businessId: string) => {
      return apiRequest(`/businesses/${businessId}`);
    },

    /**
     * Create business
     * POST /api/v1/businesses
     */
    create: async (businessData: any) => {
      return apiRequest('/businesses', {
        method: 'POST',
        body: JSON.stringify(businessData),
      });
    },

    /**
     * Update business
     * PATCH /api/v1/businesses/:businessId
     */
    update: async (businessId: string, businessData: any) => {
      return apiRequest(`/businesses/${businessId}`, {
        method: 'PATCH',
        body: JSON.stringify(businessData),
      });
    },
  },

  // ==========================================================================
  // ORDERS - Backend: /api/v1/orders/*
  // ==========================================================================
  orders: {
    /**
     * Get all orders
     * GET /api/v1/orders
     */
    getAll: async (params?: { page?: number; limit?: number; status?: string }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/orders?${query.toString()}`);
    },

    /**
     * Get order by ID
     * GET /api/v1/orders/:orderId
     */
    getById: async (orderId: string) => {
      return apiRequest(`/orders/${orderId}`);
    },

    /**
     * Create order from cart
     * POST /api/v1/orders
     */
    create: async (orderData: {
      shippingAddressId: string;
      billingAddressId?: string;
      notes?: string;
      paymentMethod?: string;
    }) => {
      return apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      });
    },

    /**
     * Update order status
     * PATCH /api/v1/orders/:orderId/status
     */
    updateStatus: async (orderId: string, status: string) => {
      return apiRequest(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    },

    /**
     * Cancel order
     * POST /api/v1/orders/:orderId/cancel
     */
    cancel: async (orderId: string, reason?: string) => {
      return apiRequest(`/orders/${orderId}/cancel`, {
        method: 'POST',
        body: JSON.stringify({ reason }),
      });
    },
  },

  // ==========================================================================
  // RFQ - Backend: /api/v1/rfq/*
  // ==========================================================================
  rfq: {
    /**
     * Get all RFQs
     * GET /api/v1/rfq
     */
    getAll: async (params?: { page?: number; limit?: number; status?: string }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/rfq?${query.toString()}`);
    },

    /**
     * Get RFQ by ID
     * GET /api/v1/rfq/:rfqId
     */
    getById: async (rfqId: string) => {
      return apiRequest(`/rfq/${rfqId}`);
    },

    /**
     * Create RFQ
     * POST /api/v1/rfq
     */
    create: async (rfqData: any) => {
      return apiRequest('/rfq', {
        method: 'POST',
        body: JSON.stringify(rfqData),
      });
    },

    /**
     * Submit quote (seller)
     * POST /api/v1/rfq/:rfqId/quotes
     */
    submitQuote: async (rfqId: string, quoteData: any) => {
      return apiRequest(`/rfq/${rfqId}/quotes`, {
        method: 'POST',
        body: JSON.stringify(quoteData),
      });
    },

    /**
     * Accept quote (buyer)
     * POST /api/v1/rfq/:rfqId/quotes/:quoteId/accept
     */
    acceptQuote: async (rfqId: string, quoteId: string) => {
      return apiRequest(`/rfq/${rfqId}/quotes/${quoteId}/accept`, {
        method: 'POST',
      });
    },
  },

  // ==========================================================================
  // CHAT - Backend: /api/v1/chat/*
  // ==========================================================================
  chat: {
    /**
     * Get or create conversation
     * POST /api/v1/chat/conversations
     */
    getOrCreateConversation: async (data: {
      buyerBusinessId: string;
      sellerBusinessId: string;
      productId?: string;
      rfqId?: string;
      orderId?: string;
    }) => {
      return apiRequest('/chat/conversations', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },

    /**
     * Get conversations for business
     * GET /api/v1/chat/conversations/business/:businessId
     */
    getConversations: async (businessId: string) => {
      return apiRequest(`/chat/conversations/business/${businessId}`);
    },

    /**
     * Get messages in conversation
     * GET /api/v1/chat/conversations/:conversationId/messages
     */
    getMessages: async (conversationId: string, params?: { page?: number; limit?: number }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/chat/conversations/${conversationId}/messages?${query.toString()}`);
    },

    /**
     * Send message
     * POST /api/v1/chat/messages
     */
    sendMessage: async (messageData: {
      conversationId: string;
      messageType?: string;
      content?: string;
      metadata?: any;
    }) => {
      return apiRequest('/chat/messages', {
        method: 'POST',
        body: JSON.stringify(messageData),
      });
    },

    /**
     * Mark messages as read
     * POST /api/v1/chat/conversations/:conversationId/read
     */
    markAsRead: async (conversationId: string) => {
      return apiRequest(`/chat/conversations/${conversationId}/read`, {
        method: 'POST',
      });
    },
  },

  // ==========================================================================
  // SEARCH - Backend: /api/v1/search/*
  // ==========================================================================
  search: {
    /**
     * Search products
     * GET /api/v1/search/products
     */
    products: async (query: string, filters?: any) => {
      const params = new URLSearchParams({ q: query });
      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined) params.append(key, String(value));
        });
      }
      return apiRequest(`/search/products?${params.toString()}`);
    },

    /**
     * Search businesses
     * GET /api/v1/search/businesses
     */
    businesses: async (query: string) => {
      return apiRequest(`/search/businesses?q=${encodeURIComponent(query)}`);
    },

    /**
     * Get suggestions
     * GET /api/v1/search/suggestions
     */
    suggestions: async (query: string) => {
      return apiRequest(`/search/suggestions?q=${encodeURIComponent(query)}`);
    },
  },

  // ==========================================================================
  // WISHLIST - Backend: /api/v1/wishlist/*
  // ==========================================================================
  wishlist: {
    /**
     * Get wishlist
     * GET /api/v1/wishlist
     */
    get: async () => {
      return apiRequest('/wishlist');
    },

    /**
     * Add to wishlist
     * POST /api/v1/wishlist
     */
    add: async (productId: string) => {
      return apiRequest('/wishlist', {
        method: 'POST',
        body: JSON.stringify({ productId }),
      });
    },

    /**
     * Remove from wishlist
     * DELETE /api/v1/wishlist/:productId
     */
    remove: async (productId: string) => {
      return apiRequest(`/wishlist/${productId}`, {
        method: 'DELETE',
      });
    },
  },

  // ==========================================================================
  // REVIEWS - Backend: /api/v1/reviews/*
  // ==========================================================================
  reviews: {
    /**
     * Get reviews for product
     * GET /api/v1/reviews/product/:productId
     */
    getForProduct: async (productId: string, params?: { page?: number; limit?: number }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/reviews/product/${productId}?${query.toString()}`);
    },

    /**
     * Create review
     * POST /api/v1/reviews
     */
    create: async (reviewData: {
      productId: string;
      orderId?: string;
      rating: number;
      title?: string;
      content?: string;
      images?: string[];
    }) => {
      return apiRequest('/reviews', {
        method: 'POST',
        body: JSON.stringify(reviewData),
      });
    },
  },

  // ==========================================================================
  // NOTIFICATIONS - Backend: /api/v1/notifications/*
  // ==========================================================================
  notifications: {
    /**
     * Get notifications
     * GET /api/v1/notifications
     */
    getAll: async (params?: { page?: number; limit?: number; unreadOnly?: boolean }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/notifications?${query.toString()}`);
    },

    /**
     * Mark as read
     * PATCH /api/v1/notifications/:notificationId/read
     */
    markAsRead: async (notificationId: string) => {
      return apiRequest(`/notifications/${notificationId}/read`, {
        method: 'PATCH',
      });
    },

    /**
     * Mark all as read
     * PATCH /api/v1/notifications/read-all
     */
    markAllAsRead: async () => {
      return apiRequest('/notifications/read-all', {
        method: 'PATCH',
      });
    },

    /**
     * Get unread count
     * GET /api/v1/notifications/unread-count
     */
    getUnreadCount: async () => {
      return apiRequest<{ count: number }>('/notifications/unread-count');
    },
  },

  // ==========================================================================
  // WALLET - Backend: /api/v1/wallet/*
  // ==========================================================================
  wallet: {
    /**
     * Get wallet
     * GET /api/v1/wallet
     */
    get: async () => {
      return apiRequest('/wallet');
    },

    /**
     * Get transactions
     * GET /api/v1/wallet/transactions
     */
    getTransactions: async (params?: { page?: number; limit?: number; type?: string }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/wallet/transactions?${query.toString()}`);
    },
  },

  // ==========================================================================
  // UPLOADS - Backend: /api/v1/uploads/*
  // ==========================================================================
  uploads: {
    /**
     * Upload file
     * POST /api/v1/uploads
     */
    upload: async (file: File, type: string = 'image') => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      const token = getAuthToken();
      const response = await fetch(`${API_BASE_URL}/uploads`, {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        body: formData,
        credentials: 'include',
      });

      return response.json();
    },

    /**
     * Upload multiple files
     * POST /api/v1/uploads/multiple
     */
    uploadMultiple: async (files: File[], type: string = 'image') => {
      const formData = new FormData();
      files.forEach((file) => formData.append('files', file));
      formData.append('type', type);

      const token = getAuthToken();
      const response = await fetch(`${API_BASE_URL}/uploads/multiple`, {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        body: formData,
        credentials: 'include',
      });

      return response.json();
    },
  },

  // ==========================================================================
  // E-INVOICE - Backend: /api/v1/e-invoice/*
  // ==========================================================================
  eInvoice: {
    /**
     * Generate E-Invoice
     * POST /api/v1/e-invoice/generate
     */
    generate: async (orderId: string) => {
      return apiRequest('/e-invoice/generate', {
        method: 'POST',
        body: JSON.stringify({ orderId }),
      });
    },

    /**
     * Get E-Invoice
     * GET /api/v1/e-invoice/:invoiceId
     */
    getById: async (invoiceId: string) => {
      return apiRequest(`/e-invoice/${invoiceId}`);
    },
  },

  // ==========================================================================
  // ANALYTICS - Backend: /api/v1/analytics/*
  // ==========================================================================
  analytics: {
    /**
     * Get seller dashboard analytics
     * GET /api/v1/analytics/seller/dashboard
     */
    getSellerDashboard: async () => {
      return apiRequest('/analytics/seller/dashboard');
    },

    /**
     * Get buyer dashboard analytics
     * GET /api/v1/analytics/buyer/dashboard
     */
    getBuyerDashboard: async () => {
      return apiRequest('/analytics/buyer/dashboard');
    },
  },

  // ==========================================================================
  // BOOKINGS (V5) - Backend: /api/v1/bookings/*
  // ==========================================================================
  bookings: {
    /**
     * Create a warehouse reservation
     * POST /api/v1/bookings/warehouse/reserve
     */
    reserveWarehouse: async (bookingData: {
      warehouseId: string;
      startDate: string;
      endDate: string;
      quantity: number;
      spaceType?: string;
      pricePerUnit: number;
      notes?: string;
      currency?: string;
    }) => {
      return apiRequest('/bookings/warehouse/reserve', {
        method: 'POST',
        body: JSON.stringify(bookingData),
      });
    },

    /**
     * Confirm a reservation with payment
     * POST /api/v1/bookings/warehouse/confirm
     */
    confirmReservation: async (reservationId: string, paymentId: string) => {
      return apiRequest('/bookings/warehouse/confirm', {
        method: 'POST',
        body: JSON.stringify({ reservationId, paymentId }),
      });
    },

    /**
     * Get all reservations for the logged-in business
     * GET /api/v1/bookings/my-reservations
     */
    getMyReservations: async (params?: { page?: number; limit?: number; status?: string }) => {
      const query = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) query.append(key, value.toString());
        });
      }
      return apiRequest(`/bookings/my-reservations?${query.toString()}`);
    },
  },

  // ==========================================================================
  // LOGISTICS (V6) - Backend: /api/v1/logistics/*
  // ==========================================================================
  logistics: {
    /**
     * Get real-time tracking for an AWB
     * GET /api/v1/logistics/track/:awbNumber
     */
    trackShipment: async (awbNumber: string) => {
      return apiRequest(`/logistics/track/${awbNumber}`);
    },
  },
};

// ============================================================================
// EXPORTS
// ============================================================================

export const SOCKET_IO_URL = SOCKET_URL;
export const API_URL = API_BASE_URL;
export default apiClient;
