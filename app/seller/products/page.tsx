'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, Plus, Search, Filter, Edit2, Trash2, Eye, MoreHorizontal, ChevronRight,
  ChevronDown, Star, TrendingUp, AlertCircle, Check, X, Upload, ImagePlus, Copy,
  BarChart3, Tag, Layers, Grid, List, ArrowUpDown, Download, RefreshCw,
  CheckCircle, XCircle, Clock, Archive, Zap, Settings, ExternalLink,
} from 'lucide-react';
import { useAppSelector } from '@/lib/redux';
import toast from 'react-hot-toast';

// Skeleton Component
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-pulse ${className}`} />
);

// Product Status Badge
const ProductStatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { bg: string; text: string; icon: any }> = {
    active: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle },
    draft: { bg: 'bg-gray-50', text: 'text-gray-600', icon: Clock },
    inactive: { bg: 'bg-red-50', text: 'text-red-700', icon: XCircle },
    outofstock: { bg: 'bg-amber-50', text: 'text-amber-700', icon: AlertCircle },
  };
  const { bg, text, icon: Icon } = config[status] || config.draft;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${bg} ${text}`}>
      <Icon className="w-3.5 h-3.5" />
      {status.charAt(0).toUpperCase() + status.slice(1).replace('outofstock', 'Out of Stock')}
    </span>
  );
};

// Product Card (Grid View)
const ProductCard = ({ product, onEdit, onDelete, onDuplicate, onToggleStatus }: any) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group"
    >
      {/* Product Image */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        {product.featured && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-amber-500 text-white text-xs font-bold rounded-lg flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" /> Featured
          </span>
        )}
        <div className="absolute top-3 right-3">
          <div className="relative">
            <button onClick={() => setShowMenu(!showMenu)} className="p-2 bg-white/90 backdrop-blur rounded-lg hover:bg-white transition-colors shadow-lg">
              <MoreHorizontal className="w-4 h-4 text-gray-700" />
            </button>
            <AnimatePresence>
              {showMenu && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="absolute right-0 top-full mt-1 w-40 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-20">
                  <button onClick={() => { onEdit(); setShowMenu(false); }} className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                    <Edit2 className="w-4 h-4" /> Edit
                  </button>
                  <button onClick={() => { onDuplicate(); setShowMenu(false); }} className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                    <Copy className="w-4 h-4" /> Duplicate
                  </button>
                  <button onClick={() => { onToggleStatus(); setShowMenu(false); }} className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                    {product.status === 'active' ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                    {product.status === 'active' ? 'Deactivate' : 'Activate'}
                  </button>
                  <hr className="my-1" />
                  <button onClick={() => { onDelete(); setShowMenu(false); }} className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        {/* Quick Stats Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex justify-between text-white text-xs">
            <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {product.views}</span>
            <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" /> {product.sales} sold</span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm">{product.name}</h3>
          <ProductStatusBadge status={product.status} />
        </div>
        <p className="text-xs text-gray-500 mb-2">SKU: {product.sku}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-gray-900">{product.price}</p>
            <p className="text-xs text-gray-500">MOQ: {product.moq} units</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">{product.stock} in stock</p>
            <div className="w-16 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
              <div className={`h-full rounded-full ${product.stock > 50 ? 'bg-green-500' : product.stock > 20 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${Math.min(100, product.stock)}%` }} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Product Row (List View)
const ProductRow = ({ product, onEdit, onDelete, isSelected, onSelect }: any) => (
  <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hover:bg-gray-50 transition-colors group">
    <td className="px-4 py-3">
      <input type="checkbox" checked={isSelected} onChange={onSelect} className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
    </td>
    <td className="px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <div>
          <p className="font-medium text-gray-900 text-sm">{product.name}</p>
          <p className="text-xs text-gray-500">SKU: {product.sku}</p>
        </div>
      </div>
    </td>
    <td className="px-4 py-3"><ProductStatusBadge status={product.status} /></td>
    <td className="px-4 py-3 font-semibold text-gray-900">{product.price}</td>
    <td className="px-4 py-3">
      <div className="flex items-center gap-2">
        <span className={`font-medium ${product.stock > 20 ? 'text-green-600' : 'text-red-600'}`}>{product.stock}</span>
        <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className={`h-full rounded-full ${product.stock > 50 ? 'bg-green-500' : product.stock > 20 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${Math.min(100, product.stock)}%` }} />
        </div>
      </div>
    </td>
    <td className="px-4 py-3 text-gray-600">{product.sales}</td>
    <td className="px-4 py-3">
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onEdit} className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
          <Edit2 className="w-4 h-4 text-blue-600" />
        </button>
        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors" title="View">
          <Eye className="w-4 h-4 text-gray-600" />
        </button>
        <button onClick={onDelete} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
          <Trash2 className="w-4 h-4 text-red-600" />
        </button>
      </div>
    </td>
  </motion.tr>
);

export default function SellerProductsPage() {
  const user = useAppSelector((state) => state.auth.user);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Mock data
  const products = [
    { id: '1', name: 'Industrial LED Light 500W', sku: 'LED-500W-001', price: '₹750', stock: 156, status: 'active', category: 'Lighting', moq: 50, views: 1234, sales: 89, featured: true, image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300' },
    { id: '2', name: 'Heavy Duty Copper Wire 4mm', sku: 'CW-4MM-001', price: '₹175/m', stock: 2500, status: 'active', category: 'Electrical', moq: 100, views: 856, sales: 234, featured: false, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },
    { id: '3', name: 'Safety Helmet Yellow', sku: 'SH-YLW-001', price: '₹150', stock: 45, status: 'active', category: 'Safety', moq: 25, views: 654, sales: 156, featured: false, image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=300' },
    { id: '4', name: 'PVC Pipe 2 Inch', sku: 'PVC-2IN-001', price: '₹35/ft', stock: 0, status: 'outofstock', category: 'Plumbing', moq: 200, views: 432, sales: 78, featured: false, image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300' },
    { id: '5', name: 'Industrial Motor 5HP', sku: 'MOT-5HP-001', price: '₹12,500', stock: 23, status: 'active', category: 'Machinery', moq: 5, views: 987, sales: 34, featured: true, image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300' },
    { id: '6', name: 'Steel Sheet 2mm', sku: 'SS-2MM-001', price: '₹85/kg', stock: 500, status: 'draft', category: 'Metal', moq: 100, views: 123, sales: 0, featured: false, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },
  ];

  const categories = ['All', 'Lighting', 'Electrical', 'Safety', 'Plumbing', 'Machinery', 'Metal'];
  const stats = { total: products.length, active: products.filter(p => p.status === 'active').length, outOfStock: products.filter(p => p.status === 'outofstock').length, draft: products.filter(p => p.status === 'draft').length };

  const filteredProducts = products.filter(p => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && p.category.toLowerCase() !== categoryFilter.toLowerCase()) return false;
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase()) && !p.sku.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id));
    }
  };

  const handleBulkAction = (action: string) => {
    toast.success(`${action} applied to ${selectedProducts.length} products`);
    setSelectedProducts([]);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between mb-8"><Skeleton className="h-10 w-48" /><Skeleton className="h-10 w-36 rounded-xl" /></div>
          <div className="grid grid-cols-4 gap-4 mb-6">{[1,2,3,4].map(i => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{[1,2,3,4,5,6].map(i => <Skeleton key={i} className="h-72 rounded-2xl" />)}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                <Link href="/seller" className="hover:text-blue-600">Dashboard</Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-gray-900 font-medium">Products</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Package className="w-8 h-8 text-blue-500" />
                Product Management
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                <Download className="w-4 h-4" /> Export
              </button>
              <Link href="/seller/products/new" className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-lg shadow-blue-500/25">
                <Plus className="w-4 h-4" /> Add Product
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Products', value: stats.total, icon: Package, color: 'blue' },
              { label: 'Active', value: stats.active, icon: CheckCircle, color: 'green' },
              { label: 'Out of Stock', value: stats.outOfStock, icon: AlertCircle, color: 'red' },
              { label: 'Drafts', value: stats.draft, icon: Clock, color: 'gray' },
            ].map((stat, i) => (
              <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-${stat.color}-50`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Toolbar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl border border-gray-100 p-4 mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="text" placeholder="Search products by name or SKU..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              {/* Filters */}
              <div className="flex items-center gap-3">
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="outofstock">Out of Stock</option>
                </select>
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  {categories.map(cat => <option key={cat} value={cat.toLowerCase()}>{cat}</option>)}
                </select>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="name">Name A-Z</option>
                  <option value="stock-low">Stock: Low to High</option>
                  <option value="stock-high">Stock: High to Low</option>
                </select>

                {/* View Toggle */}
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

            {/* Bulk Actions */}
            {selectedProducts.length > 0 && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-4">
                <span className="text-sm text-gray-600">{selectedProducts.length} selected</span>
                <button onClick={() => handleBulkAction('Activate')} className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-medium hover:bg-green-100">Activate</button>
                <button onClick={() => handleBulkAction('Deactivate')} className="px-3 py-1.5 bg-amber-50 text-amber-700 rounded-lg text-sm font-medium hover:bg-amber-100">Deactivate</button>
                <button onClick={() => handleBulkAction('Delete')} className="px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-medium hover:bg-red-100">Delete</button>
                <button onClick={() => setSelectedProducts([])} className="text-sm text-gray-500 hover:text-gray-700">Clear</button>
              </motion.div>
            )}
          </motion.div>

          {/* Products Grid/List */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onEdit={() => toast.success('Edit ' + product.name)}
                    onDelete={() => toast.success('Deleted ' + product.name)}
                    onDuplicate={() => toast.success('Duplicated ' + product.name)}
                    onToggleStatus={() => toast.success('Status toggled')}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <input type="checkbox" checked={selectedProducts.length === filteredProducts.length} onChange={handleSelectAll} className="w-4 h-4 rounded border-gray-300 text-blue-600" />
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Price</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Stock</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Sales</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredProducts.map(product => (
                      <ProductRow
                        key={product.id}
                        product={product}
                        isSelected={selectedProducts.includes(product.id)}
                        onSelect={() => setSelectedProducts(prev => prev.includes(product.id) ? prev.filter(id => id !== product.id) : [...prev, product.id])}
                        onEdit={() => toast.success('Edit ' + product.name)}
                        onDelete={() => toast.success('Deleted ' + product.name)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters or add a new product</p>
                <Link href="/seller/products/new" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                  <Plus className="w-4 h-4" /> Add Product
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
