'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, ShoppingCart, Trash2, Share2, Bell, BellOff, ChevronRight, Search,
  Grid, List, Filter, Tag, TrendingDown, TrendingUp, Star, Package,
  Clock, CheckCircle, AlertCircle, ExternalLink, MoreHorizontal, Plus,
  FolderPlus, Folder, X, Edit2, Move, Copy,
} from 'lucide-react';
import toast from 'react-hot-toast';

// Skeleton
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-pulse ${className}`} />
);

// Price Alert Badge
const PriceAlertBadge = ({ change }: { change: number }) => {
  if (change === 0) return null;
  const isDown = change < 0;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
      isDown ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
    }`}>
      {isDown ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
      {Math.abs(change)}%
    </span>
  );
};

// Wishlist Item Card
const WishlistCard = ({ item, onRemove, onAddToCart, onToggleAlert }: any) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    whileHover={{ y: -4 }}
    className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all group"
  >
    <div className="relative aspect-square bg-gray-100 overflow-hidden">
      <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
      
      <div className="absolute top-3 left-3 flex flex-col gap-2">
        {item.priceChange !== 0 && <PriceAlertBadge change={item.priceChange} />}
        {!item.inStock && (
          <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">Out of Stock</span>
        )}
      </div>

      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
        <button onClick={() => onAddToCart(item)} disabled={!item.inStock} className="p-3 bg-white rounded-full hover:bg-blue-600 hover:text-white transition-colors disabled:opacity-50">
          <ShoppingCart className="w-5 h-5" />
        </button>
        <button onClick={() => onRemove(item.id)} className="p-3 bg-white rounded-full hover:bg-red-600 hover:text-white transition-colors">
          <Trash2 className="w-5 h-5" />
        </button>
        <button className="p-3 bg-white rounded-full hover:bg-gray-800 hover:text-white transition-colors">
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      <button
        onClick={() => onToggleAlert(item.id)}
        className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
          item.alertEnabled ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-blue-50'
        }`}
      >
        <Bell className="w-4 h-4" />
      </button>
    </div>

    <div className="p-4">
      <Link href={`/products/${item.id}`}>
        <h3 className="font-semibold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors">{item.name}</h3>
      </Link>
      <p className="text-sm text-gray-500 mt-1">{item.supplier}</p>
      
      <div className="flex items-center gap-2 mt-2">
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-amber-500 fill-current" />
          <span className="text-sm font-medium">{item.rating}</span>
        </div>
        <span className="text-gray-300">•</span>
        <span className="text-sm text-gray-500">{item.orders} orders</span>
      </div>

      <div className="flex items-end justify-between mt-3">
        <div>
          <p className="text-xl font-bold text-gray-900">{item.price}</p>
          {item.originalPrice && (
            <p className="text-sm text-gray-400 line-through">{item.originalPrice}</p>
          )}
        </div>
        <p className="text-xs text-gray-500">MOQ: {item.moq}</p>
      </div>

      <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
        <Clock className="w-3 h-3" /> Added {item.addedDate}
      </p>
    </div>
  </motion.div>
);

export default function WishlistPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeCollection, setActiveCollection] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [items, setItems] = useState<any[]>([]);

  const collections = [
    { id: 'all', name: 'All Items', count: 6 },
    { id: 'electronics', name: 'Electronics', count: 4 },
    { id: 'safety', name: 'Safety Equipment', count: 2 },
  ];

  useEffect(() => {
    setTimeout(() => {
      setItems([
        { id: '1', name: 'Industrial LED Light 500W High Bay', supplier: 'BrightTech Industries', price: '₹750', originalPrice: '₹850', moq: 50, rating: 4.8, orders: 1234, image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=400', inStock: true, alertEnabled: true, priceChange: -12, addedDate: '2 days ago', collection: 'electronics' },
        { id: '2', name: 'Heavy Duty Copper Wire 4mm', supplier: 'MetalCraft Supplies', price: '₹175/m', moq: 100, rating: 4.5, orders: 856, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', inStock: true, alertEnabled: false, priceChange: 0, addedDate: '1 week ago', collection: 'electronics' },
        { id: '3', name: 'Safety Helmet Yellow Industrial', supplier: 'SafetyFirst Ltd', price: '₹150', originalPrice: '₹180', moq: 25, rating: 4.9, orders: 2345, image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400', inStock: true, alertEnabled: true, priceChange: -17, addedDate: '3 days ago', collection: 'safety' },
        { id: '4', name: 'Industrial Motor 5HP', supplier: 'PowerTech Motors', price: '₹12,500', moq: 5, rating: 4.7, orders: 432, image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400', inStock: false, alertEnabled: false, priceChange: 5, addedDate: '2 weeks ago', collection: 'electronics' },
        { id: '5', name: 'Steel Safety Toe Boots', supplier: 'SafetyFirst Ltd', price: '₹1,200', moq: 10, rating: 4.6, orders: 678, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', inStock: true, alertEnabled: false, priceChange: 0, addedDate: '5 days ago', collection: 'safety' },
        { id: '6', name: 'PVC Insulated Cable Roll', supplier: 'CableTech India', price: '₹45/m', moq: 500, rating: 4.4, orders: 1567, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', inStock: true, alertEnabled: true, priceChange: -8, addedDate: '1 day ago', collection: 'electronics' },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const filteredItems = items.filter(item => {
    if (activeCollection !== 'all' && item.collection !== activeCollection) return false;
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleRemove = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
    toast.success('Removed from wishlist');
  };

  const handleAddToCart = (item: any) => {
    toast.success(`${item.name} added to cart`);
  };

  const handleToggleAlert = (id: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, alertEnabled: !i.alertEnabled } : i));
    toast.success('Price alert updated');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1,2,3,4,5,6].map(i => <Skeleton key={i} className="h-80 rounded-2xl" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Link href="/buyer/dashboard" className="hover:text-blue-600">Dashboard</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Wishlist</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <Heart className="w-8 h-8 text-red-500 fill-current" />
                  My Wishlist
                  <span className="text-lg font-normal text-gray-500">({items.length} items)</span>
                </h1>
                <p className="text-gray-500 mt-1">Save products you love and get price drop alerts</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FolderPlus className="w-4 h-4" /> New Collection
                </button>
              </div>
            </div>
          </motion.div>

          {/* Filters & Collections */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Collections */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {collections.map(col => (
                  <button
                    key={col.id}
                    onClick={() => setActiveCollection(col.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                      activeCollection === col.id ? 'bg-red-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <Folder className="w-4 h-4" />
                    {col.name}
                    <span className={`px-2 py-0.5 rounded-full text-xs ${activeCollection === col.id ? 'bg-white/20' : 'bg-gray-100'}`}>{col.count}</span>
                  </button>
                ))}
              </div>

              {/* Search & Sort */}
              <div className="flex items-center gap-3 lg:ml-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search wishlist..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 w-48"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="recent">Recently Added</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-white shadow' : ''}`}>
                    <Grid className="w-4 h-4" />
                  </button>
                  <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-white shadow' : ''}`}>
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Wishlist Grid */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            {filteredItems.length > 0 ? (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                <AnimatePresence>
                  {filteredItems.map(item => (
                    <WishlistCard
                      key={item.id}
                      item={item}
                      onRemove={handleRemove}
                      onAddToCart={handleAddToCart}
                      onToggleAlert={handleToggleAlert}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
                <p className="text-gray-500 mb-4">Start adding products you love!</p>
                <Link href="/products" className="inline-flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600">
                  Browse Products
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
