'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, Search, Filter, ChevronDown, ChevronRight, Clock, CheckCircle, Truck,
  XCircle, RefreshCw, Eye, MessageSquare, Download, MoreHorizontal, Calendar,
  ArrowUpDown, X, MapPin, CreditCard, FileText, Star, ArrowLeft, ArrowRight,
  AlertCircle, Copy, ExternalLink, Phone, Mail, Building,
} from 'lucide-react';
import { useAppSelector } from '@/lib/redux';

// Skeleton Component
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-pulse ${className}`} />
);

// Order Status configurations
const orderStatuses = {
  pending: { label: 'Pending', color: 'amber', icon: Clock, bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  confirmed: { label: 'Confirmed', color: 'blue', icon: CheckCircle, bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  processing: { label: 'Processing', color: 'purple', icon: RefreshCw, bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  shipped: { label: 'Shipped', color: 'indigo', icon: Truck, bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  delivered: { label: 'Delivered', color: 'green', icon: CheckCircle, bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  cancelled: { label: 'Cancelled', color: 'red', icon: XCircle, bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
};

// Order Status Badge
const OrderStatusBadge = ({ status }: { status: string }) => {
  const config = orderStatuses[status as keyof typeof orderStatuses] || orderStatuses.pending;
  const StatusIcon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
      <StatusIcon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
};

// Order Timeline Item
const TimelineItem = ({ status, date, isActive, isLast }: { status: string; date: string; isActive: boolean; isLast: boolean }) => {
  const config = orderStatuses[status as keyof typeof orderStatuses] || orderStatuses.pending;
  const StatusIcon = config.icon;
  return (
    <div className="flex items-start gap-3">
      <div className="flex flex-col items-center">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isActive ? `${config.bg} ${config.text}` : 'bg-gray-100 text-gray-400'}`}>
          <StatusIcon className="w-4 h-4" />
        </div>
        {!isLast && <div className={`w-0.5 h-8 ${isActive ? 'bg-green-300' : 'bg-gray-200'}`} />}
      </div>
      <div className="pb-6">
        <p className={`font-medium text-sm ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>{config.label}</p>
        <p className="text-xs text-gray-500">{date}</p>
      </div>
    </div>
  );
};

// Filter Pill
const FilterPill = ({ label, onRemove }: { label: string; onRemove: () => void }) => (
  <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
    {label}
    <button onClick={onRemove} className="hover:bg-blue-100 rounded-full p-0.5">
      <X className="w-3 h-3" />
    </button>
  </span>
);

// Order Card Component
const OrderCard = ({ order, onViewDetails }: { order: any; onViewDetails: () => void }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300"
    >
      {/* Order Header */}
      <div className="p-5 border-b border-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-900">{order.id}</span>
              <button className="p-1 hover:bg-gray-100 rounded transition-colors" title="Copy Order ID">
                <Copy className="w-3.5 h-3.5 text-gray-400" />
              </button>
            </div>
            <span className="text-xs text-gray-400">|</span>
            <span className="text-sm text-gray-500">{order.date}</span>
          </div>
          <div className="flex items-center gap-3">
            <OrderStatusBadge status={order.status} />
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreHorizontal className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Order Items */}
      <div className="p-5">
        <div className="flex gap-4">
          {/* Product Images */}
          <div className="flex -space-x-3">
            {order.items.slice(0, 3).map((item: any, index: number) => (
              <div
                key={index}
                className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-white shadow-sm"
                style={{ zIndex: 3 - index }}
              >
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
            ))}
            {order.items.length > 3 && (
              <div className="w-16 h-16 rounded-xl bg-gray-100 border-2 border-white shadow-sm flex items-center justify-center">
                <span className="text-sm font-medium text-gray-600">+{order.items.length - 3}</span>
              </div>
            )}
          </div>
          
          {/* Order Details */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">
              {order.items.length === 1 ? order.items[0].name : `${order.items.length} items`}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Building className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm text-gray-600">{order.supplier}</span>
              {order.supplierVerified && (
                <span className="inline-flex items-center gap-0.5 text-xs text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-full">
                  <CheckCircle className="w-3 h-3" /> Verified
                </span>
              )}
            </div>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-sm text-gray-500">Qty: <span className="font-medium text-gray-900">{order.totalQuantity}</span></span>
              <span className="text-sm text-gray-500">Total: <span className="font-bold text-gray-900">{order.total}</span></span>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex flex-col items-end gap-2">
            <button
              onClick={onViewDetails}
              className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              View Details
            </button>
            <button className="px-4 py-2 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Contact
            </button>
          </div>
        </div>
        
        {/* Expand/Collapse Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full mt-4 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          {isExpanded ? 'Hide Details' : 'Show Details'}
          <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </button>
        
        {/* Expanded Details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Shipping Info */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    Shipping Address
                  </h4>
                  <p className="text-sm text-gray-600">
                    {order.shippingAddress.name}<br />
                    {order.shippingAddress.line1}<br />
                    {order.shippingAddress.city}, {order.shippingAddress.state}<br />
                    {order.shippingAddress.pincode}
                  </p>
                </div>
                
                {/* Payment Info */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                    <CreditCard className="w-4 h-4 text-gray-500" />
                    Payment
                  </h4>
                  <p className="text-sm text-gray-600">
                    Method: {order.paymentMethod}<br />
                    Status: <span className="text-green-600 font-medium">{order.paymentStatus}</span><br />
                    Transaction ID: {order.transactionId}
                  </p>
                </div>
                
                {/* Tracking Info */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                    <Truck className="w-4 h-4 text-gray-500" />
                    Tracking
                  </h4>
                  {order.trackingNumber ? (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">
                        {order.courier}<br />
                        <span className="font-mono">{order.trackingNumber}</span>
                      </p>
                      <a href={order.trackingUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                        Track Package <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">Tracking info not available yet</p>
                  )}
                </div>
              </div>
              
              {/* Items List */}
              <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 text-sm mb-3">Order Items</h4>
                <div className="space-y-3">
                  {order.items.map((item: any, index: number) => (
                    <div key={index} className="flex items-center gap-3 p-2 bg-white rounded-lg">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">SKU: {item.sku}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900 text-sm">{item.price}</p>
                        <p className="text-xs text-gray-500">x{item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default function BuyerOrdersPage() {
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);
  
  const [isLoading, setIsLoading] = useState(true);
  const [activeStatus, setActiveStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Mock orders data
  const orders = [
    {
      id: 'ORD-2024-1234',
      date: 'Dec 1, 2024',
      status: 'shipped',
      supplier: 'BrightTech Industries',
      supplierVerified: true,
      totalQuantity: 200,
      total: '₹1,45,000',
      paymentMethod: 'Bank Transfer',
      paymentStatus: 'Paid',
      transactionId: 'TXN-789456123',
      courier: 'BlueDart Express',
      trackingNumber: 'BD123456789IN',
      trackingUrl: '#',
      shippingAddress: { name: 'Warehouse A', line1: '123 Industrial Area, Phase 2', city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
      items: [
        { name: 'Industrial LED Lights 500W', sku: 'LED-500W-001', quantity: 100, price: '₹750', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' },
        { name: 'Industrial LED Lights 300W', sku: 'LED-300W-001', quantity: 100, price: '₹700', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' },
      ],
    },
    {
      id: 'ORD-2024-1233',
      date: 'Nov 28, 2024',
      status: 'processing',
      supplier: 'MetalCraft Supplies',
      supplierVerified: true,
      totalQuantity: 500,
      total: '₹87,500',
      paymentMethod: 'Credit Terms',
      paymentStatus: 'Pending',
      transactionId: 'TXN-789456124',
      courier: null,
      trackingNumber: null,
      trackingUrl: null,
      shippingAddress: { name: 'Main Office', line1: '456 Business Park', city: 'Delhi', state: 'Delhi', pincode: '110001' },
      items: [
        { name: 'Heavy Duty Copper Wire 4mm', sku: 'CW-4MM-001', quantity: 500, price: '₹175', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
      ],
    },
    {
      id: 'ORD-2024-1232',
      date: 'Nov 25, 2024',
      status: 'delivered',
      supplier: 'SafetyFirst Ltd',
      supplierVerified: false,
      totalQuantity: 150,
      total: '₹22,500',
      paymentMethod: 'UPI',
      paymentStatus: 'Paid',
      transactionId: 'TXN-789456125',
      courier: 'Delhivery',
      trackingNumber: 'DL987654321IN',
      trackingUrl: '#',
      shippingAddress: { name: 'Construction Site B', line1: '789 Project Area', city: 'Pune', state: 'Maharashtra', pincode: '411001' },
      items: [
        { name: 'Safety Helmets Yellow', sku: 'SH-YLW-001', quantity: 150, price: '₹150', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=100' },
      ],
    },
    {
      id: 'ORD-2024-1231',
      date: 'Nov 20, 2024',
      status: 'pending',
      supplier: 'PipeMaster Corp',
      supplierVerified: true,
      totalQuantity: 1000,
      total: '₹65,000',
      paymentMethod: 'Net 30',
      paymentStatus: 'Awaiting',
      transactionId: '-',
      courier: null,
      trackingNumber: null,
      trackingUrl: null,
      shippingAddress: { name: 'Warehouse B', line1: '321 Storage Complex', city: 'Chennai', state: 'Tamil Nadu', pincode: '600001' },
      items: [
        { name: 'PVC Pipes 2 inch', sku: 'PVC-2IN-001', quantity: 500, price: '₹35', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100' },
        { name: 'PVC Pipes 3 inch', sku: 'PVC-3IN-001', quantity: 500, price: '₹95', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100' },
      ],
    },
    {
      id: 'ORD-2024-1230',
      date: 'Nov 15, 2024',
      status: 'cancelled',
      supplier: 'QuickParts India',
      supplierVerified: false,
      totalQuantity: 50,
      total: '₹12,500',
      paymentMethod: 'UPI',
      paymentStatus: 'Refunded',
      transactionId: 'TXN-789456127',
      courier: null,
      trackingNumber: null,
      trackingUrl: null,
      shippingAddress: { name: 'Office', line1: '111 Tech Park', city: 'Bangalore', state: 'Karnataka', pincode: '560001' },
      items: [
        { name: 'Spare Parts Kit', sku: 'SPK-001', quantity: 50, price: '₹250', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100' },
      ],
    },
  ];

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    if (activeStatus !== 'all' && order.status !== activeStatus) return false;
    if (searchQuery && !order.id.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !order.supplier.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Status tabs
  const statusTabs = [
    { key: 'all', label: 'All Orders', count: orders.length },
    { key: 'pending', label: 'Pending', count: orders.filter(o => o.status === 'pending').length },
    { key: 'processing', label: 'Processing', count: orders.filter(o => o.status === 'processing').length },
    { key: 'shipped', label: 'Shipped', count: orders.filter(o => o.status === 'shipped').length },
    { key: 'delivered', label: 'Delivered', count: orders.filter(o => o.status === 'delivered').length },
    { key: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status === 'cancelled').length },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64 mb-8" />
          <div className="flex gap-4 mb-6">{[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-10 w-24 rounded-lg" />)}</div>
          <div className="space-y-4">{[1, 2, 3].map(i => <Skeleton key={i} className="h-48 w-full rounded-2xl" />)}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Link href="/buyer/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Orders</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <Package className="w-8 h-8 text-blue-500" />
                  My Orders
                </h1>
                <p className="text-gray-500 mt-1">Track and manage all your orders</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          </motion.div>

          {/* Search & Filters */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by order ID, supplier..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              
              {/* Sort */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none w-full md:w-48 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="amount-high">Amount: High to Low</option>
                  <option value="amount-low">Amount: Low to High</option>
                </select>
                <ArrowUpDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              
              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-3 border rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${
                  showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>
            
            {/* Advanced Filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 p-4 bg-white border border-gray-200 rounded-xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">From Date</label>
                        <input
                          type="date"
                          value={dateRange.from}
                          onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">To Date</label>
                        <input
                          type="date"
                          value={dateRange.to}
                          onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="flex items-end">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                          Apply Filters
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Status Tabs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {statusTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveStatus(tab.key)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                    activeStatus === tab.key
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  {tab.label}
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    activeStatus === tab.key ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Orders List */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-4">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order, index) => (
                <motion.div key={order.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index }}>
                  <OrderCard order={order} onViewDetails={() => router.push(`/buyer/orders/${order.id}`)} />
                </motion.div>
              ))
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters or search query</p>
                <Link href="/products" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  Browse Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.div>

          {/* Pagination */}
          {filteredOrders.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 flex items-center justify-between">
              <p className="text-sm text-gray-500">Showing {filteredOrders.length} of {orders.length} orders</p>
              <div className="flex items-center gap-2">
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50" disabled={currentPage === 1}>
                  <ArrowLeft className="w-4 h-4" />
                </button>
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === page ? 'bg-blue-600 text-white' : 'hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
