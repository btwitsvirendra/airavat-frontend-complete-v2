'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient, setAuthToken, removeAuthToken } from '../api/client';
import { User, Product, Category } from '../types';

// Generic API hook
export function useApiRequest<T>(
  fetcher: () => Promise<T>,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
}

// Auth hooks
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const savedUser = localStorage.getItem('auth_user');
    
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        // Invalid saved user, clear storage
        localStorage.removeItem('auth_user');
        localStorage.removeItem('auth_token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await apiClient.auth.login(email, password);
      if (response.success && response.data) {
        const userData: User = {
          id: response.data.user.user_id,
          email: response.data.user.email,
          full_name: response.data.user.full_name,
          name: response.data.user.full_name,
          phone: response.data.user.phone,
          role: response.data.user.role,
          status: response.data.user.status,
          is_verified: response.data.user.is_verified,
          email_verified: response.data.user.email_verified,
          createdAt: new Date(response.data.user.created_at),
          updatedAt: new Date(response.data.user.updated_at),
          roles: response.data.user.roles || ['buyer', 'seller'],
          supplierStatus: response.data.user.supplier_status || 'active',
          defaultView: response.data.user.default_view || 'buyer',
        };
        setUser(userData);
        localStorage.setItem('auth_user', JSON.stringify(userData));
        return { success: true, user: userData };
      }
      return { success: false, error: 'Login failed' };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const register = async (userData: {
    email: string;
    password: string;
    full_name: string;
    phone?: string;
    company?: string;
  }) => {
    try {
      const response = await apiClient.auth.register(userData);
      if (response.success) {
        // Auto-login after registration
        return await login(userData.email, userData.password);
      }
      return { success: false, error: 'Registration failed' };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const logout = () => {
    apiClient.auth.logout();
    localStorage.removeItem('auth_user');
    setUser(null);
  };

  return { user, loading, login, register, logout, setUser };
}

// Products hooks
export function useProducts(params?: { category_id?: string; page?: number; limit?: number }) {
  return useApiRequest<{ success: boolean; data: Product[]; pagination?: any }>(
    () => apiClient.products.getAll(params),
    [params?.category_id, params?.page, params?.limit]
  );
}

export function useProduct(id: string) {
  return useApiRequest<{ success: boolean; data: Product }>(
    () => apiClient.products.getById(id),
    [id]
  );
}

export function useProductSearch(query: string, filters?: any) {
  return useApiRequest<{ success: boolean; data: Product[] }>(
    () => apiClient.products.search(query, filters),
    [query, JSON.stringify(filters)]
  );
}

// Categories hooks
export function useCategories() {
  return useApiRequest<{ success: boolean; data: Category[] }>(
    () => apiClient.categories.getAll(),
    []
  );
}

export function useRootCategories() {
  return useApiRequest<{ success: boolean; data: Category[] }>(
    () => apiClient.categories.getRoot(),
    []
  );
}

// Cart hooks
export function useCart(businessId?: string) {
  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const sessionId = typeof window !== 'undefined' 
    ? localStorage.getItem('cart_session_id') || `session-${Date.now()}`
    : '';

  // Save session ID
  useEffect(() => {
    if (typeof window !== 'undefined' && sessionId) {
      localStorage.setItem('cart_session_id', sessionId);
    }
  }, [sessionId]);

  const fetchCart = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiClient.cart.get({ business_id: businessId, session_id: sessionId });
      if (response.success) {
        setCart(response.data || []);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [businessId, sessionId]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId: string, quantity: number, negotiatedPrice?: number) => {
    try {
      await apiClient.cart.add({
        business_id: businessId,
        product_id: productId,
        quantity,
        negotiated_price: negotiatedPrice,
        session_id: sessionId,
      });
      await fetchCart();
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const updateCartItem = async (cartItemId: string, quantity: number) => {
    try {
      await apiClient.cart.update(cartItemId, { quantity });
      await fetchCart();
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const removeFromCart = async (cartItemId: string) => {
    try {
      await apiClient.cart.remove(cartItemId);
      await fetchCart();
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  const clearCart = async () => {
    try {
      await apiClient.cart.clear({ business_id: businessId, session_id: sessionId });
      setCart([]);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  return { cart, loading, error, addToCart, updateCartItem, removeFromCart, clearCart, refetch: fetchCart };
}

// Business hooks
export function useBusinesses() {
  return useApiRequest<{ success: boolean; data: any[] }>(
    () => apiClient.businesses.getAll(),
    []
  );
}

export function useSellers() {
  return useApiRequest<{ success: boolean; data: any[] }>(
    () => apiClient.businesses.getSellers(),
    []
  );
}

// Chat hooks
export function useConversations(businessId: string) {
  return useApiRequest<{ success: boolean; data: any[] }>(
    () => apiClient.chat.getConversations(businessId),
    [businessId]
  );
}

export function useMessages(conversationId: string, page = 1, limit = 50) {
  return useApiRequest<{ success: boolean; data: any[] }>(
    () => apiClient.chat.getMessages(conversationId, page, limit),
    [conversationId, page, limit]
  );
}
