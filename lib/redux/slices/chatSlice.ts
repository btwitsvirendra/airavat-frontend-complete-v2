import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { api } from '../api';

// ============================================================================
// Types
// ============================================================================

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderBusinessId: string;
  messageType: 'text' | 'image' | 'document' | 'quote' | 'order' | 'system';
  content?: string;
  metadata?: Record<string, any>;
  isRead: boolean;
  createdAt: string;
}

export interface Conversation {
  id: string;
  buyerBusinessId: string;
  sellerBusinessId: string;
  productId?: string;
  rfqId?: string;
  orderId?: string;
  lastMessage?: ChatMessage;
  unreadCount: number;
  buyerBusiness?: {
    id: string;
    businessName: string;
    logo?: string;
  };
  sellerBusiness?: {
    id: string;
    businessName: string;
    logo?: string;
  };
  product?: {
    id: string;
    name: string;
    images: string[];
  };
  createdAt: string;
  updatedAt: string;
}

interface ChatState {
  conversations: Conversation[];
  currentConversation: Conversation | null;
  messages: ChatMessage[];
  activeProductContext: {
    id: string;
    name: string;
    images: string[];
    price?: number;
  } | null;
  isLoading: boolean;
  isLoadingMessages: boolean;
  isSending: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    hasMore: boolean;
  };
}

// ============================================================================
// Async Thunks
// ============================================================================

export const fetchConversations = createAsyncThunk(
  'chat/fetchConversations',
  async (businessId: string, { rejectWithValue }) => {
    const response = await api.chat.getConversations(businessId);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch conversations');
    }

    return response.data || [];
  }
);

export const getOrCreateConversation = createAsyncThunk(
  'chat/getOrCreateConversation',
  async (data: {
    buyerBusinessId: string;
    sellerBusinessId: string;
    productId?: string;
    rfqId?: string;
    orderId?: string;
  }, { rejectWithValue }) => {
    const response = await api.chat.getOrCreateConversation(data);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Failed to get/create conversation');
    }

    return response.data;
  }
);

export const fetchMessages = createAsyncThunk(
  'chat/fetchMessages',
  async ({ conversationId, page, limit }: { conversationId: string; page?: number; limit?: number }, { rejectWithValue }) => {
    const response = await api.chat.getMessages(conversationId, { page, limit });
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to fetch messages');
    }

    return {
      messages: response.data || [],
      pagination: response.pagination,
      append: (page || 1) > 1,
    };
  }
);

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async (data: {
    conversationId: string;
    messageType?: string;
    content?: string;
    metadata?: any;
  }, { rejectWithValue }) => {
    const response = await api.chat.sendMessage(data);
    
    if (!response.success || !response.data) {
      return rejectWithValue(response.error?.message || 'Failed to send message');
    }

    return response.data;
  }
);

export const markAsRead = createAsyncThunk(
  'chat/markAsRead',
  async (conversationId: string, { rejectWithValue }) => {
    const response = await api.chat.markAsRead(conversationId);
    
    if (!response.success) {
      return rejectWithValue(response.error?.message || 'Failed to mark as read');
    }

    return conversationId;
  }
);

// ============================================================================
// Slice
// ============================================================================

const initialState: ChatState = {
  conversations: [],
  currentConversation: null,
  messages: [],
  activeProductContext: null,
  isLoading: false,
  isLoadingMessages: false,
  isSending: false,
  error: null,
  pagination: {
    page: 1,
    limit: 50,
    hasMore: false,
  },
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentConversation: (state, action: PayloadAction<Conversation | null>) => {
      state.currentConversation = action.payload;
      state.messages = [];
    },
    setActiveProductContext: (state, action: PayloadAction<ChatState['activeProductContext']>) => {
      state.activeProductContext = action.payload;
    },
    clearActiveProductContext: (state) => {
      state.activeProductContext = null;
    },
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      // Add message if not already present
      const exists = state.messages.some((m) => m.id === action.payload.id);
      if (!exists) {
        state.messages.push(action.payload);
      }
    },
    updateConversationLastMessage: (state, action: PayloadAction<{ conversationId: string; message: ChatMessage }>) => {
      const conversation = state.conversations.find((c) => c.id === action.payload.conversationId);
      if (conversation) {
        conversation.lastMessage = action.payload.message;
        conversation.updatedAt = action.payload.message.createdAt;
      }
    },
    incrementUnreadCount: (state, action: PayloadAction<string>) => {
      const conversation = state.conversations.find((c) => c.id === action.payload);
      if (conversation) {
        conversation.unreadCount += 1;
      }
    },
    resetUnreadCount: (state, action: PayloadAction<string>) => {
      const conversation = state.conversations.find((c) => c.id === action.payload);
      if (conversation) {
        conversation.unreadCount = 0;
      }
    },
    clearMessages: (state) => {
      state.messages = [];
    },
  },
  extraReducers: (builder) => {
    // Fetch Conversations
    builder
      .addCase(fetchConversations.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.conversations = action.payload;
      })
      .addCase(fetchConversations.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Get or Create Conversation
    builder
      .addCase(getOrCreateConversation.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getOrCreateConversation.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentConversation = action.payload;
        // Add to conversations if not exists
        const exists = state.conversations.some((c) => c.id === action.payload.id);
        if (!exists) {
          state.conversations = [action.payload, ...state.conversations];
        }
      })
      .addCase(getOrCreateConversation.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch Messages
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.isLoadingMessages = true;
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.isLoadingMessages = false;
        if (action.payload.append) {
          state.messages = [...action.payload.messages, ...state.messages];
        } else {
          state.messages = action.payload.messages;
        }
        if (action.payload.pagination) {
          state.pagination = {
            page: action.payload.pagination.page,
            limit: action.payload.pagination.limit,
            hasMore: action.payload.pagination.hasMore,
          };
        }
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.isLoadingMessages = false;
        state.error = action.payload as string;
      });

    // Send Message
    builder
      .addCase(sendMessage.pending, (state) => {
        state.isSending = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isSending = false;
        state.messages.push(action.payload);
        // Update conversation's last message
        const conversation = state.conversations.find((c) => c.id === action.payload.conversationId);
        if (conversation) {
          conversation.lastMessage = action.payload;
          conversation.updatedAt = action.payload.createdAt;
        }
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isSending = false;
        state.error = action.payload as string;
      });

    // Mark as Read
    builder
      .addCase(markAsRead.fulfilled, (state, action) => {
        const conversation = state.conversations.find((c) => c.id === action.payload);
        if (conversation) {
          conversation.unreadCount = 0;
        }
        // Mark all messages in current conversation as read
        state.messages = state.messages.map((m) =>
          m.conversationId === action.payload ? { ...m, isRead: true } : m
        );
      });
  },
});

export const {
  clearError,
  setCurrentConversation,
  setActiveProductContext,
  clearActiveProductContext,
  addMessage,
  updateConversationLastMessage,
  incrementUnreadCount,
  resetUnreadCount,
  clearMessages,
} = chatSlice.actions;

export default chatSlice.reducer;
