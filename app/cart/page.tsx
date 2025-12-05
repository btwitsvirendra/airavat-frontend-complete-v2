'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Heart, Trash2, Minus, Plus, ShoppingBag, ArrowRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart, useWishlist, useAuth } from '@/lib/redux/hooks';
import FavoriteButton from '@/components/FavoriteButton';

interface ShopGroup {
  shop: {
    id: string;
    name: string;
    email?: string;
  };
  products: Array<{
    id: string;
    itemId: string;
    product: any;
    quantity: number;
    unitPrice: number;
  }>;
}

const TopBar = ({ data, onFavorite, onDelete, isFavorite }: { data: ShopGroup; onFavorite: () => void; onDelete: () => void; isFavorite: boolean }) => {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between mb-4">
        <div className="flex-1">
          <p className="text-base mb-0 opacity-75">{data.shop.name}</p>
          <p className="text-xs mb-0 opacity-75">
            Buy {data.products.length} item(s) enjoy free shipping for Standard delivery option
          </p>
        </div>
        <div className="flex items-center gap-2">
          <FavoriteButton
            isFavorite={isFavorite}
            onChange={(checked) => onFavorite()}
          />
          <button
            onClick={onDelete}
            className="p-0 inline-flex justify-center items-center text-decoration-none min-w-[35px] h-[35px] text-gray-700 hover:text-[#0D6EFD] hover:bg-gray-50 transition"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <hr className="border-gray-200 opacity-100 my-0" />
    </>
  );
};

const SideBar = ({ selectedCount, subtotal, shipping, total, isLoading }: { selectedCount: number; subtotal: number; shipping: number; total: number; isLoading: boolean }) => {
  return (
    <div className="bg-white rounded-lg border-none">
      <div className="p-4 md:p-6">
        <h6 className="text-xl font-bold mb-4">Order Summary</h6>

        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-700">Subtotal</span>
          <span className="text-sm text-gray-700">₹{subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-700">Shipping</span>
          <span className="text-sm text-gray-700">₹{shipping.toLocaleString('en-IN')}</span>
        </div>

        <hr className="border-gray-200 opacity-100 my-4" />

        <div className="flex justify-between items-center mb-4">
          <span className="font-bold text-gray-900">Total</span>
          <span className="text-xl font-bold text-gray-900">₹{total.toLocaleString('en-IN')}</span>
        </div>

        <Link
          href="/checkout"
          className="w-full bg-[#0D6EFD] hover:bg-[#0b5ed7] text-white py-3 rounded-lg text-sm font-semibold transition flex items-center justify-center h-[42px] mt-4 md:mt-6"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : `BUY (${selectedCount})`}
        </Link>

        <div className="flex items-center gap-2 mt-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-500 uppercase">Or</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <Link
          href="/products"
          className="w-full border border-[#0D6EFD] text-[#0D6EFD] hover:bg-[#0D6EFD] hover:text-white py-3 rounded-lg text-sm font-semibold transition flex items-center justify-center h-[42px] mt-4"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

const ProductCard = ({
  item,
  onQuantityChange,
  onRemove,
  onFavoriteToggle,
  isFavorite,
  isUpdating,
}: {
  item: any;
  onQuantityChange: (newQuantity: number) => void;
  onRemove: () => void;
  onFavoriteToggle: () => void;
  isFavorite: boolean;
  isUpdating: boolean;
}) => {
  const product = item.product;
  const productImage = product.images?.[0] || '/placeholder-product.png';
  const productName = product.name || 'Unknown Product';
  const productPrice = item.unitPrice || 0;
  const quantity = item.quantity || 1;

  return (
    <div className="py-4 flex gap-4">
      {/* Product Image */}
      <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden relative">
        <Image
          src={productImage}
          alt={productName}
          fill
          className="object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1 min-w-0">
            <Link href={`/products/${product.slug || product.id}`} className="text-sm font-medium text-gray-900 hover:text-[#0D6EFD] line-clamp-2">
              {productName}
            </Link>
            {item.variant?.variantName && (
              <p className="text-xs text-gray-500 mt-1">{item.variant.variantName}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <FavoriteButton isFavorite={isFavorite} onChange={onFavoriteToggle} />
            <button
              onClick={onRemove}
              disabled={isUpdating}
              className="p-1 text-gray-400 hover:text-red-500 transition disabled:opacity-50"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          {/* Quantity Controls */}
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => onQuantityChange(quantity - 1)}
              disabled={isUpdating || quantity <= 1}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 transition"
            >
              <Minus size={14} />
            </button>
            <span className="w-10 text-center text-sm font-medium">{quantity}</span>
            <button
              onClick={() => onQuantityChange(quantity + 1)}
              disabled={isUpdating}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 transition"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-lg font-bold text-gray-900">
              ₹{(productPrice * quantity).toLocaleString('en-IN')}
            </p>
            {quantity > 1 && (
              <p className="text-xs text-gray-500">₹{productPrice.toLocaleString('en-IN')} each</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function CartPage() {
  const { items, subtotal, itemCount, isLoading, isUpdating, updateQuantity, removeItem, refresh } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  // Refresh cart on mount
  useEffect(() => {
    refresh();
  }, [refresh]);

  // Group products by seller/shop
  const shopGroups = useMemo(() => {
    const groups: Record<string, ShopGroup> = {};

    items.forEach((item) => {
      const shopId = item.product.business?.id || 'default';
      const shopName = item.product.business?.businessName || 'Unknown Supplier';

      if (!groups[shopId]) {
        groups[shopId] = {
          shop: {
            id: shopId,
            name: shopName,
          },
          products: [],
        };
      }

      groups[shopId].products.push({
        id: item.productId,
        itemId: item.id,
        product: item.product,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        ...item,
      });
    });

    return Object.values(groups);
  }, [items]);

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      await removeItem(itemId);
      return;
    }
    await updateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = async (itemId: string) => {
    await removeItem(itemId);
  };

  const handleFavoriteToggle = (productId: string) => {
    if (!isAuthenticated) {
      toast.error('Please login to add to wishlist');
      return;
    }
    toggleWishlist(productId);
  };

  const shipping = 0; // Free shipping
  const total = subtotal + shipping;

  // Empty cart state
  if (!isLoading && items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-white rounded-lg p-8 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <ShoppingBag size={40} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#0D6EFD] hover:bg-[#0b5ed7] text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Start Shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Shopping Cart ({itemCount})</h1>
          {isLoading && <Loader2 className="w-5 h-5 animate-spin text-[#0D6EFD]" />}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {shopGroups.map((group) => (
              <div key={group.shop.id} className="bg-white rounded-lg p-4 md:p-6">
                <TopBar
                  data={group}
                  onFavorite={() => {}}
                  onDelete={() => {
                    group.products.forEach((p) => handleRemoveItem(p.itemId));
                  }}
                  isFavorite={false}
                />

                <div className="divide-y divide-gray-200">
                  {group.products.map((item) => (
                    <ProductCard
                      key={item.itemId}
                      item={item}
                      onQuantityChange={(qty) => handleQuantityChange(item.itemId, qty)}
                      onRemove={() => handleRemoveItem(item.itemId)}
                      onFavoriteToggle={() => handleFavoriteToggle(item.id)}
                      isFavorite={isInWishlist(item.id)}
                      isUpdating={isUpdating}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <SideBar
                selectedCount={itemCount}
                subtotal={subtotal}
                shipping={shipping}
                total={total}
                isLoading={isUpdating}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
