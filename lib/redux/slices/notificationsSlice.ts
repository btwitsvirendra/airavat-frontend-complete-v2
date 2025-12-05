import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api } from '../api';

// ============================================================================
// Types
// ============================================================================

export interface Notification {
  id: string;
  userId: string;
  type: 'order' | 'message' | 'rfq' | 'system' | 'payment' | 'review' | 'alert';
  title: string;
  message: string;
  metadata?: Record<string, any>;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

interface NotificationsState {
  items: Notification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
}

// ============================================================================
// Async Thunks
// ============================================================================

export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async (params: { page?: number; limit?: number; unreadOnly?: boolean } = {}, { rejectWithValue }) => {
    const response = await api.notifications.getAll(params);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch notifications');
    }

    return {
      notifications: response.data || [],
      pagination: response.pagination,
    };
  }
);

export const fetchUnreadCount = createAsyncThunk(
  'notifications/fetchUnreadCount',
  async (_, { rejectWithValue }) => {
    const response = await api.notifications.getUnreadCount();
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch unread count');
    }

    return response.data?.count || 0;
  }
);

export const markAsRead = createAsyncThunk(
  'notifications/markAsRead',
  async (id: string, { rejectWithValue }) => {
    const response = await api.notifications.markAsRead(id);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to mark as read');
    }

    return id;
  }
);

export const markAllAsRead = createAsyncThunk(
  'notifications/markAllAsRead',
  async (_, { rejectWithValue }) => {
    const response = await api.notifications.markAllAsRead();
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to mark all as read');
    }

    return true;
  }
);

// ============================================================================
// Slice
// ============================================================================

const initialState: NotificationsState = {
  items: [],
  unreadCount: 0,
  isLoading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    hasMore: false,
  },
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    addNotification: (state, action: PayloadAction<Notification>) => {
      // Add to beginning (newest first)
      state.items = [action.payload, ...state.items];
      if (!action.payload.isRead) {
        state.unreadCount += 1;
      }
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      const notification = state.items.find((n) => n.id === action.payload);
      state.items = state.items.filter((n) => n.id !== action.payload);
      if (notification && !notification.isRead) {
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    resetNotifications: (state) => {
      state.items = [];
      state.unreadCount = 0;
      state.pagination = {
        page: 1,
        limit: 20,
        total: 0,
        hasMore: false,
      };
    },
  },
  extraReducers: (builder) => {
    // Fetch Notifications
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.notifications;
        if (action.payload.pagination) {
          state.pagination = {
            page: action.payload.pagination.page,
            limit: action.payload.pagination.limit,
            total: action.payload.pagination.total,
            hasMore: action.payload.pagination.hasMore,
          };
        }
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Unread Count
    builder
      .addCase(fetchUnreadCount.fulfilled, (state, action) => {
        state.unreadCount = action.payload;
      });

    // Mark as Read
    builder
      .addCase(markAsRead.fulfilled, (state, action) => {
        const notification = state.items.find((n) => n.id === action.payload);
        if (notification && !notification.isRead) {
          notification.isRead = true;
          notification.readAt = new Date().toISOString();
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
      });

    // Mark All as Read
    builder
      .addCase(markAllAsRead.fulfilled, (state) => {
        const now = new Date().toISOString();
        state.items = state.items.map((n) => ({
          ...n,
          isRead: true,
          readAt: n.readAt || now,
        }));
        state.unreadCount = 0;
      });
  },
});

export const { clearError, addNotification, removeNotification, resetNotifications } = notificationsSlice.actions;
export default notificationsSlice.reducer;
