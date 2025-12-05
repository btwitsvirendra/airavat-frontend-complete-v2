'use client';

import { useCallback, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux';
import {
  // Auth
  login as loginAction,
  register as registerAction,
  logout as logoutAction,
  setCurrentView,
  toggleView,
  // Cart
  fetchCart,
  addToCart as addToCartAction,
  updateCartItem,
  removeFromCart as removeFromCartAction,
  clearCart as clearCartAction,
  // Products
  fetchProducts,
  fetchProductById,
  searchProducts,
  // Categories
  fetchCategories,
  // Wishlist
  fetchWishlist,
  addToWishlist as addToWishlistAction,
  removeFromWishlist as removeFromWishlistAction,
  // UI
  toggleSidebar,
  setSearchQuery,
  openModal,
  closeModal,
  addToast,
  setCartDrawerOpen,
} from '@/lib/redux';
import toast from 'react-hot-toast';

// ============================================================================
// Auth Hook
// ============================================================================

export function useAuth() {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading, error, currentView, isInitialized } = useAppSelector(
    (state) => state.auth
  );

  const login = useCallback(
    async (email: string, password: string) => {
      const result = await dispatch(loginAction({ email, password }));
      if (loginAction.fulfilled.match(result)) {
        toast.success('Signed in successfully!');
        return true;
      } else {
        toast.error(result.payload as string || 'Login failed');
        return false;
      }
    },
    [dispatch]
  );

  const register = useCallback(
    async (data: {
      email: string;
      password: string;
      firstName: string;
      lastName: string;
      phone?: string;
    }) => {
      const result = await dispatch(registerAction(data));
      if (registerAction.fulfilled.match(result)) {
        toast.success('Account created successfully!');
        return true;
      } else {
        toast.error(result.payload as string || 'Registration failed');
        return false;
      }
    },
    [dispatch]
  );

  const logout = useCallback(async () => {
    await dispatch(logoutAction());
    toast.success('Signed out successfully');
  }, [dispatch]);

  const switchView = useCallback(
    (view: 'buyer' | 'seller') => {
      dispatch(setCurrentView(view));
    },
    [dispatch]
  );

  const toggle = useCallback(() => {
    dispatch(toggleView());
  }, [dispatch]);

  return {
    user,
    isAuthenticated,
    isLoading,
    isInitialized,
    error,
    currentView,
    login,
    register,
    logout,
    switchView,
    toggleView: toggle,
    // Computed properties
    isSeller: user?.roles?.includes('seller') || false,
    isBuyer: user?.roles?.includes('buyer') || true,
    isHybrid: (user?.roles?.length || 0) > 1,
    businessId: user?.business?.id,
    businessName: user?.business?.businessName,
  };
}

// ============================================================================
// Cart Hook
// ============================================================================

export function useCart() {
  const dispatch = useAppDispatch();
  const { items, itemsBySeller, summary, isLoading, isUpdating, error } = useAppSelector(
    (state) => state.cart
  );
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const refresh = useCallback(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const addToCart = useCallback(
    async (variantId: string, quantity: number = 1, note?: string) => {
      const result = await dispatch(addToCartAction({ variantId, quantity, note }));
      if (addToCartAction.fulfilled.match(result)) {
        toast.success('Added to cart');
        dispatch(fetchCart()); // Refresh cart
        return true;
      } else {
        toast.error(result.payload as string || 'Failed to add to cart');
        return false;
      }
    },
    [dispatch]
  );

  const updateQuantity = useCallback(
    async (itemId: string, quantity: number) => {
      const result = await dispatch(updateCartItem({ itemId, quantity }));
      if (!updateCartItem.fulfilled.match(result)) {
        toast.error(result.payload as string || 'Failed to update cart');
      }
    },
    [dispatch]
  );

  const removeItem = useCallback(
    async (itemId: string) => {
      const result = await dispatch(removeFromCartAction(itemId));
      if (removeFromCartAction.fulfilled.match(result)) {
        toast.success('Removed from cart');
      } else {
        toast.error(result.payload as string || 'Failed to remove item');
      }
    },
    [dispatch]
  );

  const clearAll = useCallback(async () => {
    const result = await dispatch(clearCartAction());
    if (clearCartAction.fulfilled.match(result)) {
      toast.success('Cart cleared');
    }
  }, [dispatch]);

  const openCartDrawer = useCallback(() => {
    dispatch(setCartDrawerOpen(true));
  }, [dispatch]);

  const closeCartDrawer = useCallback(() => {
    dispatch(setCartDrawerOpen(false));
  }, [dispatch]);

  return {
    items,
    itemsBySeller,
    itemCount: summary.itemCount,
    subtotal: summary.subtotal,
    isLoading,
    isUpdating,
    error,
    isEmpty: items.length === 0,
    refresh,
    addToCart,
    updateQuantity,
    removeItem,
    clearAll,
    openCartDrawer,
    closeCartDrawer,
  };
}

// ============================================================================
// Products Hook
// ============================================================================

export function useProducts() {
  const dispatch = useAppDispatch();
  const { items, currentProduct, similarProducts, pagination, filters, isLoading, error } =
    useAppSelector((state) => state.products);

  const loadProducts = useCallback(
    (params?: {
      page?: number;
      limit?: number;
      category?: string;
      search?: string;
      minPrice?: number;
      maxPrice?: number;
      sort?: string;
      reset?: boolean;
    }) => {
      dispatch(fetchProducts(params || {}));
    },
    [dispatch]
  );

  const loadMore = useCallback(() => {
    if (pagination.hasMore && !isLoading) {
      dispatch(
        fetchProducts({
          ...filters,
          page: pagination.page + 1,
          reset: false,
        })
      );
    }
  }, [dispatch, pagination, filters, isLoading]);

  const loadProductById = useCallback(
    (id: string) => {
      dispatch(fetchProductById(id));
    },
    [dispatch]
  );

  const search = useCallback(
    (query: string, additionalFilters?: any) => {
      dispatch(searchProducts({ query, filters: additionalFilters }));
    },
    [dispatch]
  );

  return {
    products: items,
    currentProduct,
    similarProducts,
    pagination,
    filters,
    isLoading,
    error,
    loadProducts,
    loadMore,
    loadProductById,
    search,
  };
}

// ============================================================================
// Categories Hook
// ============================================================================

export function useCategories() {
  const dispatch = useAppDispatch();
  const { items, rootCategories, currentCategory, isLoading, error } = useAppSelector(
    (state) => state.categories
  );

  const loadCategories = useCallback(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return {
    categories: items,
    rootCategories,
    currentCategory,
    isLoading,
    error,
    loadCategories,
  };
}

// ============================================================================
// Wishlist Hook
// ============================================================================

export function useWishlist() {
  const dispatch = useAppDispatch();
  const { items, productIds, isLoading, error } = useAppSelector((state) => state.wishlist);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const refresh = useCallback(() => {
    if (isAuthenticated) {
      dispatch(fetchWishlist());
    }
  }, [dispatch, isAuthenticated]);

  const addToWishlist = useCallback(
    async (productId: string) => {
      if (!isAuthenticated) {
        toast.error('Please login to add to wishlist');
        return false;
      }
      const result = await dispatch(addToWishlistAction(productId));
      if (addToWishlistAction.fulfilled.match(result)) {
        toast.success('Added to wishlist');
        return true;
      }
      return false;
    },
    [dispatch, isAuthenticated]
  );

  const removeFromWishlist = useCallback(
    async (productId: string) => {
      const result = await dispatch(removeFromWishlistAction(productId));
      if (removeFromWishlistAction.fulfilled.match(result)) {
        toast.success('Removed from wishlist');
        return true;
      }
      return false;
    },
    [dispatch]
  );

  const isInWishlist = useCallback(
    (productId: string) => {
      return productIds.has(productId);
    },
    [productIds]
  );

  const toggleWishlist = useCallback(
    async (productId: string) => {
      if (isInWishlist(productId)) {
        return removeFromWishlist(productId);
      } else {
        return addToWishlist(productId);
      }
    },
    [isInWishlist, addToWishlist, removeFromWishlist]
  );

  return {
    items,
    itemCount: items.length,
    isLoading,
    error,
    refresh,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    toggleWishlist,
  };
}

// ============================================================================
// UI Hook
// ============================================================================

export function useUI() {
  const dispatch = useAppDispatch();
  const ui = useAppSelector((state) => state.ui);

  const toggle = useCallback(
    (element: 'sidebar' | 'mobileMenu' | 'search' | 'cartDrawer' | 'filterDrawer') => {
      switch (element) {
        case 'sidebar':
          dispatch(toggleSidebar());
          break;
        // Add more cases as needed
      }
    },
    [dispatch]
  );

  const setSearch = useCallback(
    (query: string) => {
      dispatch(setSearchQuery(query));
    },
    [dispatch]
  );

  const showModal = useCallback(
    (modal: string, data?: any) => {
      dispatch(openModal({ modal, data }));
    },
    [dispatch]
  );

  const hideModal = useCallback(() => {
    dispatch(closeModal());
  }, [dispatch]);

  const showToast = useCallback(
    (type: 'success' | 'error' | 'warning' | 'info', message: string) => {
      dispatch(addToast({ type, message }));
    },
    [dispatch]
  );

  return {
    ...ui,
    toggle,
    setSearch,
    showModal,
    hideModal,
    showToast,
  };
}

// ============================================================================
// Orders Hook
// ============================================================================

export function useOrders() {
  const dispatch = useAppDispatch();
  const { items, currentOrder, buyerOrders, sellerOrders, pagination, isLoading, error } =
    useAppSelector((state) => state.orders);

  return {
    orders: items,
    currentOrder,
    buyerOrders,
    sellerOrders,
    pagination,
    isLoading,
    error,
  };
}

// ============================================================================
// Notifications Hook
// ============================================================================

export function useNotifications() {
  const { items, unreadCount, isLoading } = useAppSelector((state) => state.notifications);

  return {
    notifications: items,
    unreadCount,
    isLoading,
  };
}
