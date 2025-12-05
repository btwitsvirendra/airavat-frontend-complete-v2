# Airavat Frontend-Backend Integration Guide

This guide explains all the changes needed to connect your Airavat frontend with your Node.js/Express backend.

## 📁 Files Created

I've created the following new files to help with integration:

```
lib/
├── hooks/
│   └── useApi.ts          # Custom hooks for API data fetching
├── providers/
│   └── AuthProvider.tsx    # Auth context for app-wide state
app/
├── login/
│   └── page.api.tsx        # API-connected login (rename to page.tsx)
├── register/
│   └── page.api.tsx        # API-connected register (rename to page.tsx)
```

---

## 🔧 Step-by-Step Integration

### Step 1: Environment Configuration

Create `.env.local` in the project root:

```env
# Backend API URL (change to your actual backend URL)
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1

# Socket.io URL for real-time features
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

For production:
```env
NEXT_PUBLIC_API_URL=https://api.airavat.com/api/v1
NEXT_PUBLIC_SOCKET_URL=https://api.airavat.com
```

---

### Step 2: Update Root Layout

Update `app/layout.tsx` to include the AuthProvider:

```tsx
import { AuthProvider } from '@/lib/providers/AuthProvider';
import { Toaster } from 'react-hot-toast';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <Toaster position="top-right" />
        </AuthProvider>
      </body>
    </html>
  );
}
```

---

### Step 3: Replace Login Page

Rename `app/login/page.api.tsx` to `app/login/page.tsx` (backup the old one first):

```bash
mv app/login/page.tsx app/login/page.old.tsx
mv app/login/page.api.tsx app/login/page.tsx
```

---

### Step 4: Replace Register Page

Rename `app/register/page.api.tsx` to `app/register/page.tsx`:

```bash
mv app/register/page.tsx app/register/page.old.tsx
mv app/register/page.api.tsx app/register/page.tsx
```

---

### Step 5: Update Products Page to Use API

Replace the mock data import in `app/products/page.tsx`:

**Before:**
```tsx
import { catalogProducts } from '@/lib/data/catalog';
import { categories } from '@/lib/data/categories';
```

**After:**
```tsx
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useProducts, useCategories } from '@/lib/hooks/useApi';
// ... rest of imports

export default function ProductsPage() {
  // Replace: const products = catalogProducts;
  const { data: productsData, loading: productsLoading, error: productsError } = useProducts();
  const { data: categoriesData, loading: categoriesLoading } = useCategories();
  
  const products = productsData?.data || [];
  const categories = categoriesData?.data || [];
  
  // Show loading state
  if (productsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3373FF]"></div>
      </div>
    );
  }
  
  // Show error state
  if (productsError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Error loading products: {productsError}</p>
      </div>
    );
  }
  
  // ... rest of component
}
```

---

### Step 6: Update Store for API Sync

Update `lib/store.ts` to sync cart with backend:

```tsx
import { apiClient } from './api/client';

// Add to AppState interface:
syncCartWithBackend: () => Promise<void>;
businessId: string | null;
setBusinessId: (id: string | null) => void;

// Add to store implementation:
businessId: null,
setBusinessId: (id) => set({ businessId: id }),

syncCartWithBackend: async () => {
  const state = get();
  if (!state.businessId) return;
  
  try {
    const response = await apiClient.cart.get({ business_id: state.businessId });
    if (response.success) {
      // Transform backend cart to frontend format
      const cartItems = response.data.map((item: any) => ({
        product: {
          id: item.product_id,
          name: item.product_name,
          price: { amount: item.unit_price, currency: 'INR', unit: 'piece' },
          // ... other product fields
        },
        quantity: item.quantity,
      }));
      set({ cart: cartItems });
    }
  } catch (error) {
    console.error('Failed to sync cart:', error);
  }
},
```

---

### Step 7: Update Individual Pages

#### Products Detail Page (`app/products/[id]/page.tsx`)

```tsx
import { useProduct } from '@/lib/hooks/useApi';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { data, loading, error } = useProduct(params.id);
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data?.data) return <NotFound />;
  
  const product = data.data;
  // ... render product
}
```

#### Cart Page (`app/cart/page.tsx`)

```tsx
import { useCart } from '@/lib/hooks/useApi';
import { useAuth } from '@/lib/providers/AuthProvider';

export default function CartPage() {
  const { user } = useAuth();
  const { cart, loading, addToCart, removeFromCart, updateCartItem, clearCart } = useCart(user?.businessId);
  
  // ... render cart with API functions
}
```

---

### Step 8: Add Backend CORS Configuration

Make sure your backend allows requests from your frontend. In your Express backend:

```javascript
const cors = require('cors');

app.use(cors({
  origin: ['http://localhost:3000', 'https://airavat.com'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
```

---

## 🔐 API Endpoints Expected

Your backend should expose these endpoints (which match the `apiClient`):

### Auth
- `POST /api/v1/users/login` - Login
- `POST /api/v1/users/register` - Register

### Products
- `GET /api/v1/products` - List products
- `GET /api/v1/products/:id` - Get product by ID
- `GET /api/v1/products/search?q=...` - Search products
- `POST /api/v1/products` - Create product (seller)
- `PUT /api/v1/products/:id` - Update product
- `DELETE /api/v1/products/:id` - Delete product

### Cart
- `GET /api/v1/cart` - Get cart
- `POST /api/v1/cart` - Add to cart
- `PUT /api/v1/cart/:id` - Update cart item
- `DELETE /api/v1/cart/:id` - Remove from cart

### Categories
- `GET /api/v1/categories` - List all categories
- `GET /api/v1/categories/root` - List root categories
- `GET /api/v1/categories/:id` - Get category by ID

### Businesses
- `GET /api/v1/businesses` - List businesses
- `GET /api/v1/businesses/:id` - Get business by ID
- `GET /api/v1/businesses/sellers` - List sellers

### Chat
- `POST /api/v1/chat/conversations` - Create/get conversation
- `GET /api/v1/chat/conversations/business/:id` - Get conversations
- `GET /api/v1/chat/conversations/:id/messages` - Get messages
- `POST /api/v1/chat/messages` - Send message

### Payment Links
- `POST /api/v1/payment-links` - Create payment link
- `GET /api/v1/payment-links/code/:code` - Get by code

### Invoices
- `POST /api/v1/invoices` - Create invoice
- `GET /api/v1/invoices/:id` - Get invoice

---

## 🔄 Response Format Expected

All API responses should follow this format:

```json
{
  "success": true,
  "data": { ... },
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

Or for errors:
```json
{
  "success": false,
  "error": "Error message here"
}
```

---

## ✅ Checklist

- [ ] Create `.env.local` with API URLs
- [ ] Update `app/layout.tsx` with AuthProvider
- [ ] Replace login page with API version
- [ ] Replace register page with API version
- [ ] Update products page to use hooks
- [ ] Update product detail page
- [ ] Update cart page with API sync
- [ ] Update seller dashboard pages
- [ ] Update RFQ pages
- [ ] Update chat/messaging pages
- [ ] Configure backend CORS
- [ ] Test all API endpoints
- [ ] Add error boundaries

---

## 🐛 Debugging Tips

1. **Check Network Tab**: Open browser DevTools → Network tab to see API requests
2. **Console Errors**: Check for CORS or auth errors in console
3. **API Response**: Verify backend returns correct JSON format
4. **Token Storage**: Check localStorage for `auth_token` and `auth_user`

---

## 📝 Notes

- The mock data files (`lib/data/*.ts`) can be kept as fallbacks during development
- Consider adding React Query or SWR for better caching and state management
- Add proper error boundaries for better UX
- Implement proper loading skeletons for better perceived performance
