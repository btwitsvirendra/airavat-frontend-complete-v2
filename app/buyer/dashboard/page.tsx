'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag, Package, FileText, Heart, TrendingUp, TrendingDown, ArrowRight,
  Bell, Search, Clock, CheckCircle, Truck, XCircle, RefreshCw, ChevronRight,
  MessageSquare, Plus, HelpCircle, Zap, Activity, Wallet, Receipt, Store, Users, Sparkles, Eye,
} from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/lib/redux';

// Skeleton Component
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-pulse ${className}`} />
);

// Stat Card Component
const StatCard = ({ title, value, change, changeType, icon: Icon, color, bgGradient, delay = 0 }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
  >
    <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10 ${bgGradient} blur-2xl group-hover:opacity-20 transition-opacity`} />
    <div className="flex items-start justify-between relative z-10">
      <div>
        <p className="text-gray-500 text-sm font-medium mb-2">{title}</p>
        <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{value}</h3>
        <div className="flex items-center gap-1 mt-2">
          {changeType === 'up' && <TrendingUp className="w-4 h-4 text-green-500" />}
          {changeType === 'down' && <TrendingDown className="w-4 h-4 text-red-500" />}
          {changeType === 'neutral' && <Activity className="w-4 h-4 text-gray-400" />}
          <span className={`text-sm font-medium ${changeType === 'up' ? 'text-green-600' : changeType === 'down' ? 'text-red-600' : 'text-gray-500'}`}>
            {change}
          </span>
          <span className="text-xs text-gray-400">vs last month</span>
        </div>
      </div>
      <div className={`p-4 rounded-2xl ${color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-7 h-7 ${color.replace('bg-', 'text-')}`} />
      </div>
    </div>
    <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: '70%' }} transition={{ duration: 1, delay: delay + 0.3 }} className={`h-full ${bgGradient} rounded-full`} />
    </div>
  </motion.div>
);

// Order Status Badge
const OrderStatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { bg: string; text: string; icon: any }> = {
    pending: { bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
    confirmed: { bg: 'bg-blue-50', text: 'text-blue-700', icon: CheckCircle },
    processing: { bg: 'bg-purple-50', text: 'text-purple-700', icon: RefreshCw },
    shipped: { bg: 'bg-indigo-50', text: 'text-indigo-700', icon: Truck },
    delivered: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle },
    cancelled: { bg: 'bg-red-50', text: 'text-red-700', icon: XCircle },
  };
  const { bg, text, icon: StatusIcon } = config[status.toLowerCase()] || config.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${bg} ${text}`}>
      <StatusIcon className="w-3.5 h-3.5" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// Quick Action Button
const QuickActionButton = ({ icon: Icon, label, href, color, delay = 0 }: any) => (
  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay }}>
    <Link href={href}>
      <div className="group relative p-4 bg-white rounded-2xl border border-gray-100 hover:border-transparent hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden">
        <div className={`absolute inset-0 ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className={`p-3 rounded-xl ${color} bg-opacity-10 group-hover:bg-white group-hover:bg-opacity-20 transition-all duration-300`}>
            <Icon className={`w-6 h-6 ${color.replace('bg-gradient-to-r from-', 'text-').split(' ')[0]} group-hover:text-white transition-colors`} />
          </div>
          <span className="text-sm font-medium text-gray-700 group-hover:text-white transition-colors">{label}</span>
        </div>
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
    </Link>
  </motion.div>
);

// Notification Item
const NotificationItem = ({ icon: Icon, title, message, time, type, isNew }: any) => {
  const colors: Record<string, string> = {
    success: 'bg-green-50 text-green-600 border-green-200',
    warning: 'bg-amber-50 text-amber-600 border-amber-200',
    info: 'bg-blue-50 text-blue-600 border-blue-200',
    error: 'bg-red-50 text-red-600 border-red-200',
  };
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className={`p-4 rounded-xl border ${colors[type]} relative group hover:shadow-md transition-all duration-300`}>
      {isNew && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
      <div className="flex gap-3">
        <div className={`p-2 rounded-lg ${colors[type].split(' ')[0]}`}><Icon className="w-5 h-5" /></div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 text-sm">{title}</p>
          <p className="text-xs text-gray-600 mt-0.5 truncate">{message}</p>
          <p className="text-xs text-gray-400 mt-1">{time}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default function BuyerDashboard() {
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'shipped' | 'delivered'>('all');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { title: 'Total Orders', value: '156', change: '+12.5%', changeType: 'up', icon: ShoppingBag, color: 'bg-blue-500', bgGradient: 'bg-gradient-to-r from-blue-500 to-blue-600' },
    { title: 'Active RFQs', value: '8', change: '+3', changeType: 'up', icon: FileText, color: 'bg-purple-500', bgGradient: 'bg-gradient-to-r from-purple-500 to-purple-600' },
    { title: 'Pending Deliveries', value: '12', change: '-2', changeType: 'down', icon: Truck, color: 'bg-amber-500', bgGradient: 'bg-gradient-to-r from-amber-500 to-orange-500' },
    { title: 'Total Spent', value: '₹24.5L', change: '+18.2%', changeType: 'up', icon: Wallet, color: 'bg-green-500', bgGradient: 'bg-gradient-to-r from-green-500 to-emerald-500' },
  ];

  const recentOrders = [
    { id: 'ORD-2024-1234', product: 'Industrial LED Lights (500W)', supplier: 'BrightTech Industries', quantity: 200, total: '₹1,45,000', status: 'shipped', date: '2 hours ago', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' },
    { id: 'ORD-2024-1233', product: 'Heavy Duty Copper Wire 4mm', supplier: 'MetalCraft Supplies', quantity: 500, total: '₹87,500', status: 'processing', date: '1 day ago', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
    { id: 'ORD-2024-1232', product: 'Safety Helmets (Yellow)', supplier: 'SafetyFirst Ltd', quantity: 150, total: '₹22,500', status: 'delivered', date: '3 days ago', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=100' },
    { id: 'ORD-2024-1231', product: 'PVC Pipes 2 inch', supplier: 'PipeMaster Corp', quantity: 1000, total: '₹65,000', status: 'pending', date: '5 days ago', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100' },
  ];

  const activeRFQs = [
    { id: 'RFQ-2024-089', product: 'Industrial Motors 5HP', quotes: 4, deadline: '2 days left' },
    { id: 'RFQ-2024-088', product: 'Steel Sheets 2mm', quotes: 7, deadline: '5 days left' },
    { id: 'RFQ-2024-087', product: 'Packaging Materials', quotes: 12, deadline: '1 week left' },
  ];

  const quickActions = [
    { icon: Plus, label: 'New Order', href: '/products', color: 'bg-gradient-to-r from-blue-500 to-blue-600' },
    { icon: FileText, label: 'Create RFQ', href: '/rfq/create', color: 'bg-gradient-to-r from-purple-500 to-purple-600' },
    { icon: MessageSquare, label: 'Messages', href: '/messages', color: 'bg-gradient-to-r from-green-500 to-emerald-500' },
    { icon: Heart, label: 'Wishlist', href: '/favorites', color: 'bg-gradient-to-r from-pink-500 to-rose-500' },
    { icon: Store, label: 'Suppliers', href: '/suppliers', color: 'bg-gradient-to-r from-amber-500 to-orange-500' },
    { icon: Receipt, label: 'Invoices', href: '/buyer/invoices', color: 'bg-gradient-to-r from-indigo-500 to-indigo-600' },
  ];

  const notifications = [
    { icon: Truck, title: 'Order Shipped', message: 'Your order ORD-2024-1234 has been shipped', time: '2 hours ago', type: 'success', isNew: true },
    { icon: MessageSquare, title: 'New Quote Received', message: 'BrightTech sent a quote for RFQ-2024-089', time: '5 hours ago', type: 'info', isNew: true },
    { icon: Clock, title: 'RFQ Deadline', message: 'RFQ-2024-087 expires in 2 days', time: '1 day ago', type: 'warning' },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div><Skeleton className="h-8 w-48 mb-2" /><Skeleton className="h-4 w-64" /></div>
            <Skeleton className="h-10 w-32 rounded-lg" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex justify-between">
                  <div><Skeleton className="h-4 w-24 mb-3" /><Skeleton className="h-8 w-20 mb-2" /><Skeleton className="h-3 w-32" /></div>
                  <Skeleton className="h-14 w-14 rounded-2xl" />
                </div>
                <Skeleton className="h-1.5 w-full mt-4 rounded-full" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100">
              <Skeleton className="h-6 w-40 mb-6" />
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4 py-4 border-b border-gray-50">
                  <Skeleton className="h-16 w-16 rounded-xl" />
                  <div className="flex-1"><Skeleton className="h-4 w-48 mb-2" /><Skeleton className="h-3 w-32" /></div>
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <Skeleton className="h-6 w-32 mb-6" />
              <div className="space-y-4">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 w-full rounded-xl" />)}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 opacity-5" />
      <div className="relative p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Buyer Dashboard</span>
                <Sparkles className="w-6 h-6 text-amber-500" />
              </h1>
              <p className="text-gray-500 mt-1">Welcome back, <span className="font-medium text-gray-700">{user?.fullName || 'Buyer'}</span>! Here's your business overview.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search orders, products..." className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64 transition-all" />
              </div>
              <button className="relative p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">3</span>
              </button>
              {user?.roles?.includes('seller') && (
                <Link href="/seller/dashboard" className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all text-sm font-medium shadow-lg shadow-purple-500/25">
                  <Store className="w-4 h-4" />Switch to Selling
                </Link>
              )}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => <StatCard key={stat.title} {...stat} delay={index * 0.1} />)}
          </div>

          {/* Quick Actions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Zap className="w-5 h-5 text-amber-500" />Quick Actions</h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {quickActions.map((action, index) => <QuickActionButton key={action.label} {...action} delay={0.5 + index * 0.05} />)}
            </div>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Orders */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Package className="w-5 h-5 text-blue-500" />Recent Orders</h2>
                  <Link href="/buyer/orders" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 group">View All<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></Link>
                </div>
                <div className="flex gap-2 mt-4">
                  {(['all', 'pending', 'shipped', 'delivered'] as const).map((tab) => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}>
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="divide-y divide-gray-50">
                {recentOrders.filter((order) => activeTab === 'all' || order.status === activeTab).map((order, index) => (
                  <motion.div key={order.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + index * 0.1 }} className="p-4 hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                        <Image src={order.image} alt={order.product} fill className="object-cover group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-gray-900 truncate">{order.product}</p>
                            <p className="text-sm text-gray-500">{order.supplier}</p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-xs text-gray-400">{order.id}</span>
                              <span className="text-xs text-gray-400">•</span>
                              <span className="text-xs text-gray-400">{order.quantity} units</span>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="font-bold text-gray-900">{order.total}</p>
                            <p className="text-xs text-gray-400 mt-1">{order.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <OrderStatusBadge status={order.status} />
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors"><Eye className="w-4 h-4 text-gray-500" /></button>
                            <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors"><MessageSquare className="w-4 h-4 text-gray-500" /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Active RFQs */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2"><FileText className="w-5 h-5 text-purple-500" />Active RFQs</h3>
                  <Link href="/buyer/rfq" className="text-xs text-purple-600 hover:text-purple-700 font-medium">View All</Link>
                </div>
                <div className="p-4 space-y-3">
                  {activeRFQs.map((rfq, index) => (
                    <motion.div key={rfq.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + index * 0.1 }} className="p-3 bg-gradient-to-r from-purple-50 to-transparent rounded-xl hover:from-purple-100 transition-colors cursor-pointer group">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{rfq.product}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{rfq.id}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="inline-flex items-center gap-1 text-xs text-purple-600 font-medium"><Users className="w-3 h-3" />{rfq.quotes} quotes</span>
                        <span className="text-xs text-amber-600 font-medium flex items-center gap-1"><Clock className="w-3 h-3" />{rfq.deadline}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="p-4 border-t border-gray-100">
                  <Link href="/rfq/create" className="w-full flex items-center justify-center gap-2 py-2.5 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition-colors text-sm font-medium">
                    <Plus className="w-4 h-4" />Create New RFQ
                  </Link>
                </div>
              </motion.div>

              {/* Notifications */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2"><Bell className="w-5 h-5 text-amber-500" />Notifications</h3>
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-medium">3 new</span>
                </div>
                <div className="p-4 space-y-3">
                  {notifications.map((notification, index) => <NotificationItem key={index} {...notification} />)}
                </div>
                <div className="p-4 border-t border-gray-100">
                  <Link href="/notifications" className="w-full flex items-center justify-center gap-2 py-2.5 text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
                    View All Notifications<ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>

              {/* Help Card */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4"><HelpCircle className="w-6 h-6" /></div>
                  <h3 className="font-bold text-lg mb-2">Need Help?</h3>
                  <p className="text-white/80 text-sm mb-4">Our support team is here to help you with any questions.</p>
                  <button className="w-full py-2.5 bg-white text-blue-600 rounded-xl font-medium text-sm hover:bg-white/90 transition-colors">Contact Support</button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
