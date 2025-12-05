import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

// ============================================================================
// Types
// ============================================================================

export interface Order {
  id: string;
  orderNumber: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'partial' | 'paid' | 'failed' | 'refunded';
  items: OrderItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  shippingAmount: number;
  totalAmount: number;
  buyerBusinessId: string;
  sellerBusinessId: string;
  buyer?: {
    id: string;
    businessName: string;
  };
  seller?: {
    id: string;
    businessName: string;
  };
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
  };
  notes?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  createdAt: string;
  updatedAt: string;
  expectedDeliveryDate?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string;
  productName: string;
  variantName?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  sku?: string;
  image?: string;
}

interface OrdersState {
  items: Order[];
  currentOrder: Order | null;
  buyerOrders: Order[];
  sellerOrders: Order[];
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
// Async Thunks
// ============================================================================

export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async (params: { page?: number; limit?: number; status?: string; role?: 'buyer' | 'seller' } = {}, { rejectWithValue }) => {
    const response = await api.orders.getAll(params);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch orders');
    }

    return {
      orders: response.data || [],
      pagination: response.pagination,
      role: params.role,
    };
  }
);

export const fetchOrderById = createAsyncThunk(
  'orders/fetchOrderById',
  async (id: string, { rejectWithValue }) => {
    const response = await api.orders.getById(id);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Order not found');
    }

    return response.data;
  }
);

export const createOrder = createAsyncThunk(
  'orders/createOrder',
  async (data: {
    shippingAddressId: string;
    billingAddressId?: string;
    notes?: string;
    paymentMethod?: string;
  }, { rejectWithValue }) => {
    const response = await api.orders.create(data);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Failed to create order');
    }

    return response.data;
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateOrderStatus',
  async ({ id, status, notes }: { id: string; status: string; notes?: string }, { rejectWithValue }) => {
    const response = await api.orders.updateStatus(id, status, notes);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to update order status');
    }

    return { id, status, notes };
  }
);

export const cancelOrder = createAsyncThunk(
  'orders/cancelOrder',
  async ({ id, reason }: { id: string; reason?: string }, { rejectWithValue }) => {
    const response = await api.orders.cancel(id, reason);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to cancel order');
    }

    return id;
  }
);

// ============================================================================
// Slice
// ============================================================================

const initialState: OrdersState = {
  items: [],
  currentOrder: null,
  buyerOrders: [],
  sellerOrders: [],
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

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Orders
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.orders;
        if (action.payload.pagination) {
          state.pagination = action.payload.pagination;
        }
        // Separate by role
        if (action.payload.role === 'buyer') {
          state.buyerOrders = action.payload.orders;
        } else if (action.payload.role === 'seller') {
          state.sellerOrders = action.payload.orders;
        }
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Order By ID
    builder
      .addCase(fetchOrderById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentOrder = action.payload;
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Create Order
    builder
      .addCase(createOrder.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentOrder = action.payload;
        state.buyerOrders = [action.payload, ...state.buyerOrders];
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Update Order Status
    builder
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload;
        
        // Update in all lists
        const updateOrder = (orders: Order[]) =>
          orders.map((order) =>
            order.id === id ? { ...order, status: status as Order['status'] } : order
          );
        
        state.items = updateOrder(state.items);
        state.buyerOrders = updateOrder(state.buyerOrders);
        state.sellerOrders = updateOrder(state.sellerOrders);
        
        if (state.currentOrder?.id === id) {
          state.currentOrder = { ...state.currentOrder, status: status as Order['status'] };
        }
      });

    // Cancel Order
    builder
      .addCase(cancelOrder.fulfilled, (state, action) => {
        const id = action.payload;
        
        const updateOrder = (orders: Order[]) =>
          orders.map((order) =>
            order.id === id ? { ...order, status: 'cancelled' as const } : order
          );
        
        state.items = updateOrder(state.items);
        state.buyerOrders = updateOrder(state.buyerOrders);
        state.sellerOrders = updateOrder(state.sellerOrders);
        
        if (state.currentOrder?.id === id) {
          state.currentOrder = { ...state.currentOrder, status: 'cancelled' };
        }
      });
  },
});

export const { clearError, clearCurrentOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
