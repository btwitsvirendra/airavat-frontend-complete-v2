# Airavat Frontend-Backend API Integration Mapping

## 🔴 Critical Fixes Required

The current frontend API client (`lib/api/client.ts`) has several mismatches with the backend. This document shows exactly what needs to be fixed.

---

## 1. Authentication Endpoints

### ❌ WRONG (Current Frontend)
```typescript
// Frontend calls:
'/users/login'    // POST
'/users/register' // POST
```

### ✅ CORRECT (Backend)
```typescript
// Backend expects:
'/auth/login'     // POST
'/auth/register'  // POST
'/auth/me'        // GET - get current user
'/auth/logout'    // POST
```

### Response Format Difference

**Backend returns:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { "id": "...", "email": "...", "firstName": "...", ... },
    "accessToken": "eyJhbG..."
  }
}
```

**Frontend expects:**
```json
{
  "success": true,
  "data": {
    "token": "...",    // ❌ Wrong key - should be "accessToken"
    "user": { ... }
  }
}
```

### Fix Required
Change `response.data.token` to `response.data.accessToken` in auth handlers.

---

## 2. Product Endpoints

### ❌ WRONG (Current Frontend)
```typescript
// Update product
apiRequest(`/products/${id}`, { method: 'PUT', ... })
```

### ✅ CORRECT (Backend)
```typescript
// Update product uses PATCH, not PUT
apiRequest(`/products/${id}`, { method: 'PATCH', ... })
```

### Additional Product Endpoints Available
```
GET  /products/slug/:slug           - Get by slug
GET  /products/:productId/similar   - Similar products
GET  /products/:productId/variants  - Product variants
GET  /products/seller/my-products   - Seller's products
POST /products/:productId/duplicate - Duplicate product
PATCH /products/:productId/status   - Update status only
```

---

## 3. Cart Endpoints

### ❌ WRONG (Current Frontend)
```typescript
// Add to cart
apiRequest('/cart', { method: 'POST', body: { product_id, quantity } })

// Update cart item
apiRequest(`/cart/${cartItemId}`, { method: 'PUT', ... })

// Clear cart
apiRequest('/cart', { method: 'DELETE' })
```

### ✅ CORRECT (Backend)
```typescript
// Add to cart - different endpoint and body structure!
apiRequest('/cart/add', { 
  method: 'POST', 
  body: { variantId, quantity, note, sessionId } 
})

// Update cart item
apiRequest(`/cart/items/${itemId}`, { method: 'PATCH', ... })

// Clear cart
apiRequest('/cart/clear', { method: 'DELETE' })

// NEW: Get cart count
apiRequest('/cart/count')

// NEW: Merge guest cart after login
apiRequest('/cart/merge', { method: 'POST', body: { sessionId } })
```

### Key Differences:
1. **Add endpoint**: `/cart` → `/cart/add`
2. **Item ID prefix**: `/cart/:id` → `/cart/items/:id`
3. **Method for update**: `PUT` → `PATCH`
4. **Clear endpoint**: `/cart` DELETE → `/cart/clear` DELETE
5. **Body field**: `product_id` → `variantId`

---

## 4. Chat Endpoints

### Field Name Differences

**Frontend uses (snake_case):**
```typescript
{
  buyer_business_id: string;
  seller_business_id: string;
  product_id: string;
  conversation_id: string;
}
```

**Backend expects (camelCase):**
```typescript
{
  buyerBusinessId: string;
  sellerBusinessId: string;
  productId: string;
  conversationId: string;
}
```

---

## 5. Complete Endpoint Mapping

| Feature | Frontend (Wrong) | Backend (Correct) | Method |
|---------|-----------------|-------------------|--------|
| **Auth** |
| Login | `/users/login` | `/auth/login` | POST |
| Register | `/users/register` | `/auth/register` | POST |
| Get User | - | `/auth/me` | GET |
| Logout | - | `/auth/logout` | POST |
| Refresh Token | - | `/auth/refresh-token` | POST |
| Forgot Password | - | `/auth/forgot-password` | POST |
| Reset Password | - | `/auth/reset-password` | POST |
| **Products** |
| Get All | `/products` ✅ | `/products` | GET |
| Get By ID | `/products/:id` ✅ | `/products/:id` | GET |
| Get By Slug | - | `/products/slug/:slug` | GET |
| Get By Category | - | `/products/category/:slug` | GET |
| Create | `/products` ✅ | `/products` | POST |
| Update | `/products/:id` (PUT) | `/products/:id` (PATCH) | PATCH |
| Delete | `/products/:id` ✅ | `/products/:id` | DELETE |
| My Products | - | `/products/seller/my-products` | GET |
| **Cart** |
| Get | `/cart` ✅ | `/cart` | GET |
| Add | `/cart` | `/cart/add` | POST |
| Update Item | `/cart/:id` | `/cart/items/:id` | PATCH |
| Remove Item | `/cart/:id` | `/cart/items/:id` | DELETE |
| Clear | `/cart` | `/cart/clear` | DELETE |
| Count | - | `/cart/count` | GET |
| Merge | - | `/cart/merge` | POST |
| **Categories** |
| Get All | `/categories` ✅ | `/categories` | GET |
| Get Root | `/categories/root` ✅ | `/categories/root` | GET |
| Get By ID | `/categories/:id` ✅ | `/categories/:id` | GET |
| **Businesses** |
| Get All | `/businesses` ✅ | `/businesses` | GET |
| Get By ID | `/businesses/:id` ✅ | `/businesses/:id` | GET |
| Create | `/businesses` ✅ | `/businesses` | POST |

---

## 6. Environment Configuration

### Required `.env.local`:
```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1

# Socket.io URL for real-time features
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

**Note:** Default port is `5000`, not `3000`!

---

## 7. Response Format

All backend responses follow this format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Success with Pagination
```json
{
  "success": true,
  "message": "Success",
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10,
    "hasMore": true
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      { "field": "email", "message": "Email is required" }
    ]
  }
}
```

---

## 8. Authentication Flow

### Token Storage
```typescript
// Access token - stored in localStorage
localStorage.setItem('auth_token', accessToken);

// Refresh token - stored in HTTP-only cookie by backend
// Frontend doesn't need to handle this
```

### Request Header
```typescript
headers: {
  'Authorization': `Bearer ${accessToken}`,
  'Content-Type': 'application/json'
}
```

### Token Refresh
- Backend automatically sets refresh token in cookie
- Call `/auth/refresh-token` when access token expires
- Response includes new `accessToken`

---

## 9. Backend CORS Configuration

The backend should have this CORS configuration:

```javascript
// src/config/cors.js
const corsOptions = {
  origin: [
    'http://localhost:3000',      // Next.js dev
    'http://localhost:3001',      // Alternative port
    process.env.FRONTEND_URL,     // Production frontend
  ],
  credentials: true,              // For cookies
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
```

---

## 10. Migration Steps

### Step 1: Replace API Client
```bash
# Backup old client
mv lib/api/client.ts lib/api/client-old.ts

# Use new client
mv lib/api/client-v2.ts lib/api/client.ts
```

### Step 2: Update Auth Pages
Replace login/register to use new client structure.

### Step 3: Update Cart Operations
- Change `product_id` → `variantId`
- Change add endpoint to `/cart/add`
- Change update method to `PATCH`

### Step 4: Update Product Operations
- Change update method from `PUT` to `PATCH`

### Step 5: Fix Field Names
Change all `snake_case` to `camelCase` for backend compatibility.

---

## 11. Testing Checklist

- [ ] Login works with correct credentials
- [ ] Registration creates new user
- [ ] Token is stored and sent with requests
- [ ] Products list loads
- [ ] Product detail page works
- [ ] Add to cart works
- [ ] Cart updates work
- [ ] Categories load
- [ ] Search works
- [ ] Logout clears session

---

## Files Created

1. **`lib/api/client-v2.ts`** - Corrected API client
2. **`BACKEND_API_MAPPING.md`** - This document

## Quick Start

```bash
# 1. Start backend
cd Airavat-Backend-server
npm install
npm run dev  # Runs on port 5000

# 2. Start frontend
cd Airavat
# Update .env.local with correct URLs
npm install
npm run dev  # Runs on port 3000
```
