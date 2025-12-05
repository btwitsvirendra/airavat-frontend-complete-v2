'use client';

/**
 * Store Bridge - Provides Zustand-like interface using Redux
 * This allows gradual migration from Zustand to Redux
 * Components can use useStore() and it will work with Redux
 */

import { useCallback, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux';
import {
  // Auth
  logout as logoutAction,
  setCurrentView,
  toggleView as toggleViewAction,
  // Cart
  addToCart as addToCartAction,
  removeFromCart as removeFromCartAction,
  clearCart as clearCartAction,
  fetchCart,
  // Wishlist
  addToWishlist as addToWishlistAction,
  removeFromWishlist as removeFromWishlistAction,
  // UI
  toggleSidebar as toggleSidebarAction,
  setSearchQuery as setSearchQueryAction,
} from '@/lib/redux';

// Type for the old Zustand store interface
interface StoreState {
  // User
  user: any;
  setUser: (user: any) => void;
  
  // View
  currentView: 'buyer' | 'seller';
  setCurrentView: (view: 'buyer' | 'seller') => void;
  toggleView: () => void;
  
  // Cart (keeping Zustand cart for now as Redux cart has different structure)
  cart: Array<{ product: any; quantity: number }>;
  addToCart: (product: any, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  
  // Favorites/Wishlist
  favorites: any[];
  addToFavorites: (product: any) => void;
  removeFromFavorites: (productId: string) => void;
  
  // UI
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Chat (keeping local for now)
  activeConversationId: string | null;
  activeProductContext: any;
  setActiveConversationId: (id: string | null) => void;
  messages: any[];
  addMessage: (message: any) => void;
  startProductChat: (product: any, supplierId?: string) => void;
}

// Create a selector function type for Zustand compatibility
type Selector<T> = (state: StoreState) => T;

// Hook that mimics Zustand's useStore
export function useStore(): StoreState;
export function useStore<T>(selector: Selector<T>): T;
export function useStore<T>(selector?: Selector<T>): StoreState | T {
  const dispatch = useAppDispatch();
  
  // Get Redux state
  const authUser = useAppSelector((state) => state.auth.user);
  const currentView = useAppSelector((state) => state.auth.currentView);
  const reduxCart = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const isSidebarOpen = useAppSelector((state) => state.ui.isSidebarOpen);
  const searchQuery = useAppSelector((state) => state.ui.searchQuery);
  
  // Transform Redux user to old format
  const user = useMemo(() => {
    if (!authUser) return null;
    return {
      id: authUser.id,
      email: authUser.email,
      full_name: authUser.fullName,
      name: authUser.fullName,
      role: 'buyer',
      phone: authUser.phone,
      company: authUser.business?.businessName,
      status: authUser.status,
      is_verified: authUser.isVerified,
      email_verified: authUser.emailVerified,
      createdAt: new Date(authUser.createdAt),
      updatedAt: new Date(authUser.updatedAt),
      roles: authUser.roles,
      supplierStatus: authUser.business?.canSell ? 'active' : null,
      defaultView: currentView,
    };
  }, [authUser, currentView]);
  
  // Transform Redux cart to old format
  const cart = useMemo(() => {
    return reduxCart.map((item) => ({
      product: {
        id: item.productId,
        name: item.product.name,
        slug: item.product.slug,
        images: item.product.images,
        price: {
          amount: item.unitPrice,
          currency: 'INR',
          unit: 'piece',
        },
        stock: item.variant.stockQuantity,
        minOrderQuantity: 1,
        supplier: {
          id: item.product.business.id,
          name: item.product.business.businessName,
        },
      },
      quantity: item.quantity,
    }));
  }, [reduxCart]);
  
  // Transform wishlist to favorites
  const favorites = useMemo(() => {
    return wishlistItems.map((item) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      images: item.images,
      price: {
        amount: item.basePrice,
        currency: 'INR',
        unit: 'piece',
      },
      stock: item.stockQuantity,
      minOrderQuantity: item.minOrderQuantity,
    }));
  }, [wishlistItems]);
  
  // Action creators
  const setUser = useCallback((newUser: any) => {
    if (!newUser) {
      dispatch(logoutAction());
    }
    // For setting user, we'd need a login action with credentials
    // This is a no-op for now as we handle auth through login/register
  }, [dispatch]);
  
  const setCurrentViewAction = useCallback((view: 'buyer' | 'seller') => {
    dispatch(setCurrentView(view));
  }, [dispatch]);
  
  const toggleView = useCallback(() => {
    dispatch(toggleViewAction());
  }, [dispatch]);
  
  const addToCart = useCallback((product: any, quantity: number) => {
    // Need variantId for Redux cart
    // For now, use product.id as variantId (assuming 1:1 mapping)
    const variantId = product.variantId || product.id;
    dispatch(addToCartAction({ variantId, quantity })).then(() => {
      dispatch(fetchCart());
    });
  }, [dispatch]);
  
  const removeFromCart = useCallback((productId: string) => {
    // Find the cart item by product ID
    const item = reduxCart.find((i) => i.productId === productId);
    if (item) {
      dispatch(removeFromCartAction(item.id));
    }
  }, [dispatch, reduxCart]);
  
  const clearCart = useCallback(() => {
    dispatch(clearCartAction());
  }, [dispatch]);
  
  const addToFavorites = useCallback((product: any) => {
    dispatch(addToWishlistAction(product.id));
  }, [dispatch]);
  
  const removeFromFavorites = useCallback((productId: string) => {
    dispatch(removeFromWishlistAction(productId));
  }, [dispatch]);
  
  const toggleSidebar = useCallback(() => {
    dispatch(toggleSidebarAction());
  }, [dispatch]);
  
  const setSearchQuery = useCallback((query: string) => {
    dispatch(setSearchQueryAction(query));
  }, [dispatch]);
  
  // Chat state (local for now)
  const activeConversationId = null;
  const activeProductContext = null;
  const messages: any[] = [];
  
  const setActiveConversationId = useCallback((id: string | null) => {
    // TODO: Implement with chat slice
  }, []);
  
  const addMessage = useCallback((message: any) => {
    // TODO: Implement with chat slice
  }, []);
  
  const startProductChat = useCallback((product: any, supplierId?: string) => {
    // TODO: Implement with chat slice
  }, []);
  
  // Build the full state object
  const state: StoreState = {
    user,
    setUser,
    currentView,
    setCurrentView: setCurrentViewAction,
    toggleView,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    favorites,
    addToFavorites,
    removeFromFavorites,
    isSidebarOpen,
    toggleSidebar,
    searchQuery,
    setSearchQuery,
    activeConversationId,
    activeProductContext,
    setActiveConversationId,
    messages,
    addMessage,
    startProductChat,
  };
  
  // If a selector is provided, use it
  if (selector) {
    return selector(state);
  }
  
  return state;
}

export default useStore;
