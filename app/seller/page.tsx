'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp, TrendingDown, Package, Users, ShoppingBag, AlertCircle, ArrowRight,
  Plus, MessageSquare, DollarSign, Eye, Star, Clock, CheckCircle, XCircle,
  BarChart3, PieChart, Activity, Zap, Bell, Search, Settings, ChevronRight,
  ArrowUpRight, ArrowDownRight, Layers, Target, Award, Truck, FileText,
  Calendar, Filter, MoreHorizontal, RefreshCw, Download, ExternalLink,
  Sparkles, TrendingUp as TrendUp, Box, CreditCard, Percent, ShieldCheck,
} from 'lucide-react';
import { useAppSelector } from '@/lib/redux';

// Premium Skeleton with shimmer effect
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`relative overflow-hidden bg-gray-200 rounded ${className}`}>
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
  </div>
);

// Animated Counter Component
const AnimatedCounter = ({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

// 3D Stat Card with glassmorphism
const StatCard3D = ({ title, value, change, changeType, icon: Icon, gradient, delay = 0 }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30, rotateX: -15 }}
    animate={{ opacity: 1, y: 0, rotateX: 0 }}
    transition={{ duration: 0.6, delay, type: 'spring' }}
    whileHover={{ y: -8, rotateY: 5, scale: 1.02 }}
    style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
    className="relative group"
  >
    <div className={`absolute inset-0 ${gradient} rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity`} />
    <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-xl overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/40 to-transparent rounded-full -translate-y-16 translate-x-16" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-black/5 to-transparent rounded-full translate-y-12 -translate-x-12" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-2xl ${gradient} shadow-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
            changeType === 'up' ? 'bg-green-100 text-green-700' : 
            changeType === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
          }`}>
            {changeType === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {change}
          </div>
        </div>
        <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        
        {/* Mini Chart */}
        <div className="mt-4 flex items-end gap-1 h-8">
          {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.5, delay: delay + i * 0.1 }}
              className={`flex-1 ${gradient} rounded-sm opacity-60`}
            />
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

// Order Status Badge
const StatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { bg: string; text: string; dot: string }> = {
    new: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
    processing: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
    shipped: { bg: 'bg-purple-50', text: 'text-purple-700', dot: 'bg-purple-500' },
    delivered: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
    cancelled: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  };
  const { bg, text, dot } = config[status] || config.new;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${bg} ${text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot} animate-pulse`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// Circular Progress Ring
const ProgressRing = ({ progress, size = 80, strokeWidth = 8, color = '#3B82F6' }: any) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} stroke="#E5E7EB" strokeWidth={strokeWidth} fill="none" />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{ strokeDasharray: circumference }}
      />
    </svg>
  );
};

// Quick Action Button with hover effects
const QuickActionBtn = ({ icon: Icon, label, href, color, delay = 0 }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, delay }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <Link href={href} className="group block">
      <div className="relative p-4 bg-white rounded-2xl border border-gray-100 hover:border-transparent transition-all duration-300 overflow-hidden">
        <div className={`absolute inset-0 ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
        <div className="relative z-10 flex flex-col items-center gap-2">
          <div className={`p-3 rounded-xl ${color} bg-opacity-10 group-hover:bg-white/20 transition-all`}>
            <Icon className="w-5 h-5 text-gray-700 group-hover:text-white transition-colors" />
          </div>
          <span className="text-xs font-medium text-gray-600 group-hover:text-white transition-colors">{label}</span>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default function SellerDashboard() {
  const user = useAppSelector((state) => state.auth.user);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [activeOrderTab, setActiveOrderTab] = useState('all');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { title: 'Total Revenue', value: '₹24,56,890', change: '+18.2%', changeType: 'up', icon: DollarSign, gradient: 'bg-gradient-to-br from-emerald-500 to-teal-600' },
    { title: 'Total Orders', value: '1,284', change: '+12.5%', changeType: 'up', icon: ShoppingBag, gradient: 'bg-gradient-to-br from-blue-500 to-indigo-600' },
    { title: 'Active RFQs', value: '47', change: '+8', changeType: 'up', icon: FileText, gradient: 'bg-gradient-to-br from-purple-500 to-pink-600' },
    { title: 'Conversion Rate', value: '24.8%', change: '+2.4%', changeType: 'up', icon: Target, gradient: 'bg-gradient-to-br from-amber-500 to-orange-600' },
  ];

  const recentOrders = [
    { id: 'ORD-2024-1256', buyer: 'TechCorp Industries', product: 'Industrial LED 500W', quantity: 200, total: '₹1,50,000', status: 'new', time: '5 mins ago', avatar: 'TC' },
    { id: 'ORD-2024-1255', buyer: 'BuildWell Construction', product: 'Safety Equipment Set', quantity: 50, total: '₹75,000', status: 'processing', time: '2 hours ago', avatar: 'BC' },
    { id: 'ORD-2024-1254', buyer: 'Global Traders Ltd', product: 'Copper Wire 4mm', quantity: 1000, total: '₹1,75,000', status: 'shipped', time: '1 day ago', avatar: 'GT' },
    { id: 'ORD-2024-1253', buyer: 'Metro Supplies', product: 'PVC Pipes Bundle', quantity: 500, total: '₹32,500', status: 'delivered', time: '2 days ago', avatar: 'MS' },
  ];

  const topProducts = [
    { name: 'Industrial LED 500W', sales: 456, revenue: '₹34.2L', growth: 23, image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' },
    { name: 'Copper Wire 4mm', sales: 312, revenue: '₹54.6L', growth: 18, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
    { name: 'Safety Helmets', sales: 289, revenue: '₹4.3L', growth: 12, image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=100' },
  ];

  const alerts = [
    { type: 'warning', icon: AlertCircle, title: 'Low Stock Alert', message: '5 products below minimum stock level', action: 'View Products' },
    { type: 'info', icon: MessageSquare, title: 'New Messages', message: '12 unread buyer inquiries', action: 'View Messages' },
    { type: 'success', icon: Award, title: 'Performance Badge', message: 'You earned "Top Seller" badge this month!', action: 'View Details' },
  ];

  const quickActions = [
    { icon: Plus, label: 'Add Product', href: '/seller/products/new', color: 'bg-gradient-to-br from-blue-500 to-blue-600' },
    { icon: Package, label: 'Inventory', href: '/seller/inventory', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
    { icon: FileText, label: 'RFQ Requests', href: '/seller/rfq', color: 'bg-gradient-to-br from-amber-500 to-orange-500' },
    { icon: Truck, label: 'Shipments', href: '/seller/shipments', color: 'bg-gradient-to-br from-green-500 to-emerald-500' },
    { icon: BarChart3, label: 'Analytics', href: '/seller/analytics', color: 'bg-gradient-to-br from-pink-500 to-rose-500' },
    { icon: Settings, label: 'Settings', href: '/seller/settings', color: 'bg-gradient-to-br from-gray-500 to-gray-600' },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div><Skeleton className="h-10 w-64 mb-2" /><Skeleton className="h-5 w-80" /></div>
            <Skeleton className="h-12 w-40 rounded-xl" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-48 rounded-3xl" />)}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Skeleton className="lg:col-span-2 h-96 rounded-2xl" />
            <Skeleton className="h-96 rounded-2xl" />
          </div>
        </div>
        <style jsx global>{`
          @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Background Decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-100/40 to-purple-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-emerald-100/40 to-teal-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="relative p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 flex items-center gap-3">
                Seller Dashboard
                <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                  <Sparkles className="w-8 h-8 text-amber-500" />
                </motion.div>
              </h1>
              <p className="text-gray-500 mt-1">Welcome back, <span className="font-semibold text-gray-700">{user?.fullName || 'Seller'}</span>! Here's your business performance.</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Period Selector */}
              <div className="flex bg-white rounded-xl border border-gray-200 p-1">
                {['24h', '7d', '30d', '90d'].map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedPeriod === period ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
              <button className="relative p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">5</span>
              </button>
              <Link href="/buyer/dashboard" className="hidden md:flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all font-medium shadow-lg shadow-purple-500/25">
                <Users className="w-4 h-4" />
                Switch to Buying
              </Link>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatCard3D key={stat.title} {...stat} delay={index * 0.1} />
            ))}
          </div>

          {/* Quick Actions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              Quick Actions
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {quickActions.map((action, i) => (
                <QuickActionBtn key={action.label} {...action} delay={0.5 + i * 0.05} />
              ))}
            </div>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Recent Orders */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-blue-500" />
                    Recent Orders
                  </h2>
                  <Link href="/seller/orders" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    View All <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="flex gap-2 mt-4">
                  {['all', 'new', 'processing', 'shipped'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveOrderTab(tab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        activeOrderTab === tab ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="divide-y divide-gray-50">
                {recentOrders.map((order, i) => (
                  <motion.div key={order.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.1 }} className="p-4 hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                        {order.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-gray-900">{order.buyer}</p>
                          <span className="text-xs text-gray-400">{order.id}</span>
                        </div>
                        <p className="text-sm text-gray-500 truncate">{order.product} × {order.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{order.total}</p>
                        <p className="text-xs text-gray-400">{order.time}</p>
                      </div>
                      <StatusBadge status={order.status} />
                      <button className="p-2 opacity-0 group-hover:opacity-100 hover:bg-gray-200 rounded-lg transition-all">
                        <MoreHorizontal className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Alerts & Notifications */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="space-y-4">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
                  <Bell className="w-5 h-5 text-amber-500" />
                  Alerts
                </h3>
                <div className="space-y-3">
                  {alerts.map((alert, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      className={`p-3 rounded-xl border ${
                        alert.type === 'warning' ? 'bg-amber-50 border-amber-200' :
                        alert.type === 'success' ? 'bg-green-50 border-green-200' : 'bg-blue-50 border-blue-200'
                      }`}
                    >
                      <div className="flex gap-3">
                        <alert.icon className={`w-5 h-5 flex-shrink-0 ${
                          alert.type === 'warning' ? 'text-amber-600' :
                          alert.type === 'success' ? 'text-green-600' : 'text-blue-600'
                        }`} />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">{alert.title}</p>
                          <p className="text-xs text-gray-600 mt-0.5">{alert.message}</p>
                          <button className="text-xs font-medium text-blue-600 hover:text-blue-700 mt-1">{alert.action} →</button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Performance Ring */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-5 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Performance Score
                </h3>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <ProgressRing progress={87} color="#22C55E" />
                    <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold">87</span>
                  </div>
                  <div>
                    <p className="text-white/80 text-sm mb-2">Excellent! You're in the top 10% of sellers.</p>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-white/20 rounded text-xs">Fast Shipper</span>
                      <span className="px-2 py-1 bg-white/20 rounded text-xs">Top Rated</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Top Products */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <TrendUp className="w-5 h-5 text-green-500" />
                Top Performing Products
              </h2>
              <Link href="/seller/products" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All Products</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topProducts.map((product, i) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">{product.name}</h4>
                      <p className="text-xs text-gray-500">{product.sales} units sold</p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {product.growth}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                    <span className="text-sm text-gray-500">Revenue</span>
                    <span className="font-bold text-gray-900">{product.revenue}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
