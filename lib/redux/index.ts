// Redux Store
export { store, useAppDispatch, useAppSelector } from './store';
export type { RootState, AppDispatch } from './store';

// API
export { api, getAuthToken, setAuthToken, clearAuthData, getCartSessionId, SOCKET_IO_URL, API_URL } from './api';
export type { ApiResponse, BackendUser, BackendProduct, BackendCategory, BackendCart, BackendCartItem } from './api';

// Auth Slice
export {
  default as authReducer,
  login,
  register,
  logout,
  refreshUser,
  initializeAuth,
  updateProfile,
  changePassword,
  clearError as clearAuthError,
  setCurrentView,
  toggleView,
  clearRequires2FA,
} from './slices/authSlice';
export type { AuthUser } from './slices/authSlice';

// Cart Slice
export {
  default as cartReducer,
  fetchCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  mergeCart,
  getCartCount,
  clearError as clearCartError,
  resetCart,
  optimisticUpdateQuantity,
  optimisticRemove as optimisticRemoveFromCart,
} from './slices/cartSlice';
export type { CartItem, CartItemBySeller } from './slices/cartSlice';

// Products Slice
export {
  default as productsReducer,
  fetchProducts,
  fetchProductById,
  fetchProductBySlug,
  fetchSimilarProducts,
  fetchMyProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  clearError as clearProductsError,
  clearCurrentProduct,
  setFilters,
  clearFilters,
  resetProducts,
} from './slices/productsSlice';
export type { Product, ProductVariant } from './slices/productsSlice';

// Categories Slice
export {
  default as categoriesReducer,
  fetchCategories,
  fetchRootCategories,
  fetchCategoryById,
  fetchCategoryBySlug,
  clearError as clearCategoriesError,
  clearCurrentCategory,
} from './slices/categoriesSlice';
export type { Category } from './slices/categoriesSlice';

// UI Slice
export {
  default as uiReducer,
  toggleSidebar,
  setSidebarOpen,
  toggleMobileMenu,
  setMobileMenuOpen,
  toggleSearch,
  setSearchOpen,
  toggleCartDrawer,
  setCartDrawerOpen,
  toggleFilterDrawer,
  setFilterDrawerOpen,
  setSearchQuery,
  openModal,
  closeModal,
  addToast,
  removeToast,
  clearToasts,
  setTheme,
  toggleTheme,
  setPageLoading,
  closeAllDrawers,
} from './slices/uiSlice';
export type { Toast } from './slices/uiSlice';

// Business Slice
export {
  default as businessReducer,
  fetchBusinesses,
  fetchBusinessById,
  fetchBusinessBySlug,
  createBusiness,
  updateBusiness,
  searchBusinesses,
  clearError as clearBusinessError,
  clearCurrentBusiness,
  setMyBusiness,
} from './slices/businessSlice';
export type { Business } from './slices/businessSlice';

// Orders Slice
export {
  default as ordersReducer,
  fetchOrders,
  fetchOrderById,
  createOrder,
  updateOrderStatus,
  cancelOrder,
  clearError as clearOrdersError,
  clearCurrentOrder,
} from './slices/ordersSlice';
export type { Order, OrderItem } from './slices/ordersSlice';

// Chat Slice
export {
  default as chatReducer,
  fetchConversations,
  getOrCreateConversation,
  fetchMessages,
  sendMessage,
  markAsRead as markChatAsRead,
  clearError as clearChatError,
  setCurrentConversation,
  setActiveProductContext,
  clearActiveProductContext,
  addMessage,
  updateConversationLastMessage,
  incrementUnreadCount,
  resetUnreadCount,
  clearMessages,
} from './slices/chatSlice';
export type { ChatMessage, Conversation } from './slices/chatSlice';

// Wishlist Slice
export {
  default as wishlistReducer,
  fetchWishlist,
  addToWishlist,
  removeFromWishlist,
  checkWishlistItem,
  clearError as clearWishlistError,
  clearWishlist,
  optimisticAdd as optimisticAddToWishlist,
  optimisticRemove as optimisticRemoveFromWishlist,
} from './slices/wishlistSlice';

// Notifications Slice
export {
  default as notificationsReducer,
  fetchNotifications,
  fetchUnreadCount,
  markAsRead as markNotificationAsRead,
  markAllAsRead as markAllNotificationsAsRead,
  clearError as clearNotificationsError,
  addNotification,
  removeNotification,
  resetNotifications,
} from './slices/notificationsSlice';
export type { Notification } from './slices/notificationsSlice';
