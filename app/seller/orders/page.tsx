'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, Search, Filter, ChevronRight, Clock, CheckCircle, Truck, XCircle,
  RefreshCw, Eye, MessageSquare, Download, MoreHorizontal, Calendar, ArrowRight,
  MapPin, Phone, Mail, Printer, AlertCircle, ChevronDown, Check, X, Send,
  FileText, DollarSign, Box, User, Building, Copy, ExternalLink,
} from 'lucide-react';
import { useAppSelector } from '@/lib/redux';
import toast from 'react-hot-toast';

// Skeleton
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-pulse ${className}`} />
);

// Order Status configurations
const orderStatuses = {
  pending: { label: 'Pending', color: 'amber', icon: Clock, next: 'confirmed' },
  confirmed: { label: 'Confirmed', color: 'blue', icon: CheckCircle, next: 'processing' },
  processing: { label: 'Processing', color: 'purple', icon: RefreshCw, next: 'shipped' },
  shipped: { label: 'Shipped', color: 'indigo', icon: Truck, next: 'delivered' },
  delivered: { label: 'Delivered', color: 'green', icon: CheckCircle, next: null },
  cancelled: { label: 'Cancelled', color: 'red', icon: XCircle, next: null },
};

// Status Badge
const StatusBadge = ({ status }: { status: string }) => {
  const config = orderStatuses[status as keyof typeof orderStatuses] || orderStatuses.pending;
  const Icon = config.icon;
  const colors: Record<string, string> = {
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    purple: 'bg-purple-50 text-purple-700 border-purple-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    green: 'bg-green-50 text-green-700 border-green-200',
    red: 'bg-red-50 text-red-700 border-red-200',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${colors[config.color]}`}>
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
};

// Status Update Dropdown
const StatusDropdown = ({ currentStatus, onUpdate }: { currentStatus: string; onUpdate: (status: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const statuses = Object.entries(orderStatuses).filter(([key]) => key !== 'cancelled');

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-100 flex items-center gap-1">
        Update Status <ChevronDown className="w-3 h-3" />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-20">
            {statuses.map(([key, config]) => (
              <button
                key={key}
                onClick={() => { onUpdate(key); setIsOpen(false); }}
                className={`w-full px-3 py-2 text-left text-sm flex items-center gap-2 ${currentStatus === key ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                <config.icon className="w-4 h-4" />
                {config.label}
                {currentStatus === key && <Check className="w-4 h-4 ml-auto" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Order Card
const OrderCard = ({ order, onViewDetails, onUpdateStatus }: any) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg transition-all">
      {/* Header */}
      <div className="p-5 border-b border-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              {order.buyer.name.split(' ').map((n: string) => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">{order.id}</h3>
                <button onClick={() => navigator.clipboard.writeText(order.id)} className="p-1 hover:bg-gray-100 rounded">
                  <Copy className="w-3.5 h-3.5 text-gray-400" />
                </button>
              </div>
              <p className="text-sm text-gray-500">{order.buyer.name} • {order.date}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={order.status} />
            <StatusDropdown currentStatus={order.status} onUpdate={(status) => onUpdateStatus(order.id, status)} />
          </div>
        </div>
      </div>

      {/* Order Items Preview */}
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className="flex -space-x-2">
            {order.items.slice(0, 3).map((item: any, i: number) => (
              <div key={i} className="w-14 h-14 rounded-xl border-2 border-white overflow-hidden relative shadow-sm">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
            ))}
            {order.items.length > 3 && (
              <div className="w-14 h-14 rounded-xl border-2 border-white bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-600">
                +{order.items.length - 3}
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className="font-medium text-gray-900">{order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
            <p className="text-sm text-gray-500 line-clamp-1">{order.items.map((i: any) => i.name).join(', ')}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-gray-900">{order.total}</p>
            <p className="text-xs text-gray-500">{order.paymentStatus}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <button onClick={() => setIsExpanded(!isExpanded)} className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1">
              {isExpanded ? 'Hide' : 'Show'} Details
              <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Print">
              <Printer className="w-4 h-4 text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Message">
              <MessageSquare className="w-4 h-4 text-gray-500" />
            </button>
            <button onClick={onViewDetails} className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 flex items-center gap-1">
              View Details <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Expanded Details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Buyer Info */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                    <User className="w-4 h-4 text-gray-500" /> Buyer
                  </h4>
                  <p className="text-sm font-medium text-gray-900">{order.buyer.name}</p>
                  <p className="text-sm text-gray-600">{order.buyer.company}</p>
                  <div className="mt-2 space-y-1">
                    <p className="text-xs text-gray-500 flex items-center gap-1"><Phone className="w-3 h-3" /> {order.buyer.phone}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><Mail className="w-3 h-3" /> {order.buyer.email}</p>
                  </div>
                </div>

                {/* Shipping Info */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-gray-500" /> Shipping
                  </h4>
                  <p className="text-sm text-gray-600">{order.shipping.address}</p>
                  <p className="text-sm text-gray-600">{order.shipping.city}, {order.shipping.state}</p>
                  <p className="text-sm text-gray-600">{order.shipping.pincode}</p>
                  {order.tracking && (
                    <p className="text-xs text-blue-600 mt-2 font-mono">{order.tracking}</p>
                  )}
                </div>

                {/* Payment Info */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                    <DollarSign className="w-4 h-4 text-gray-500" /> Payment
                  </h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{order.subtotal}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">GST</span><span>{order.gst}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{order.shippingCost}</span></div>
                    <div className="flex justify-between font-bold border-t pt-1 mt-1"><span>Total</span><span>{order.total}</span></div>
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 text-sm mb-3">Order Items</h4>
                <div className="space-y-2">
                  {order.items.map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-3 p-2 bg-white rounded-lg">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">SKU: {item.sku}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{item.price}</p>
                        <p className="text-xs text-gray-500">×{item.quantity}</p>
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

export default function SellerOrdersPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    setTimeout(() => {
      setOrders([
        {
          id: 'ORD-2024-1256',
          date: 'Dec 4, 2024',
          status: 'pending',
          buyer: { name: 'Rajesh Kumar', company: 'TechCorp Industries', phone: '+91 98765 43210', email: 'rajesh@techcorp.com' },
          items: [
            { name: 'Industrial LED 500W', sku: 'LED-500W-001', price: '₹750', quantity: 100, image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' },
            { name: 'LED Driver 100W', sku: 'DRV-100W-001', price: '₹250', quantity: 100, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
          ],
          subtotal: '₹1,00,000',
          gst: '₹18,000',
          shippingCost: 'FREE',
          total: '₹1,18,000',
          paymentStatus: 'Paid',
          shipping: { address: '123 Industrial Area', city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
          tracking: null,
        },
        {
          id: 'ORD-2024-1255',
          date: 'Dec 3, 2024',
          status: 'processing',
          buyer: { name: 'Amit Patel', company: 'BuildWell Construction', phone: '+91 98765 43211', email: 'amit@buildwell.com' },
          items: [
            { name: 'Safety Helmet Yellow', sku: 'SH-YLW-001', price: '₹150', quantity: 200, image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=100' },
          ],
          subtotal: '₹30,000',
          gst: '₹5,400',
          shippingCost: '₹500',
          total: '₹35,900',
          paymentStatus: 'Paid',
          shipping: { address: '456 Project Site B', city: 'Pune', state: 'Maharashtra', pincode: '411001' },
          tracking: null,
        },
        {
          id: 'ORD-2024-1254',
          date: 'Dec 2, 2024',
          status: 'shipped',
          buyer: { name: 'Priya Singh', company: 'Global Traders Ltd', phone: '+91 98765 43212', email: 'priya@globaltraders.com' },
          items: [
            { name: 'Copper Wire 4mm', sku: 'CW-4MM-001', price: '₹175', quantity: 1000, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
          ],
          subtotal: '₹1,75,000',
          gst: '₹31,500',
          shippingCost: 'FREE',
          total: '₹2,06,500',
          paymentStatus: 'Paid',
          shipping: { address: '789 Trade Center', city: 'Delhi', state: 'Delhi', pincode: '110001' },
          tracking: 'BD123456789IN',
        },
        {
          id: 'ORD-2024-1253',
          date: 'Dec 1, 2024',
          status: 'delivered',
          buyer: { name: 'Vikram Sharma', company: 'Metro Supplies', phone: '+91 98765 43213', email: 'vikram@metrosupplies.com' },
          items: [
            { name: 'PVC Pipe 2 Inch', sku: 'PVC-2IN-001', price: '₹35', quantity: 500, image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100' },
          ],
          subtotal: '₹17,500',
          gst: '₹3,150',
          shippingCost: '₹300',
          total: '₹20,950',
          paymentStatus: 'Paid',
          shipping: { address: '321 Warehouse Complex', city: 'Chennai', state: 'Tamil Nadu', pincode: '600001' },
          tracking: 'DL987654321IN',
        },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const tabs = [
    { key: 'all', label: 'All Orders', count: orders.length },
    { key: 'pending', label: 'Pending', count: orders.filter(o => o.status === 'pending').length },
    { key: 'processing', label: 'Processing', count: orders.filter(o => o.status === 'processing').length },
    { key: 'shipped', label: 'Shipped', count: orders.filter(o => o.status === 'shipped').length },
    { key: 'delivered', label: 'Delivered', count: orders.filter(o => o.status === 'delivered').length },
  ];

  const filteredOrders = orders.filter(o => {
    if (activeTab !== 'all' && o.status !== activeTab) return false;
    if (searchQuery && !o.id.toLowerCase().includes(searchQuery.toLowerCase()) && !o.buyer.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleUpdateStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    toast.success(`Order ${orderId} updated to ${newStatus}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
        <div className="max-w-5xl mx-auto">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="flex gap-2 mb-6">{[1,2,3,4,5].map(i => <Skeleton key={i} className="h-10 w-24 rounded-xl" />)}</div>
          <div className="space-y-4">{[1,2,3].map(i => <Skeleton key={i} className="h-48 rounded-2xl" />)}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="p-6 lg:p-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Link href="/seller" className="hover:text-blue-600">Dashboard</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Orders</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <Package className="w-8 h-8 text-blue-500" />
                  Order Management
                </h1>
                <p className="text-gray-500 mt-1">Manage and fulfill your customer orders</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <Download className="w-4 h-4" /> Export
                </button>
              </div>
            </div>
          </motion.div>

          {/* Search & Filters */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search orders by ID or buyer name..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {tabs.map(tab => (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${activeTab === tab.key ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
                  {tab.label}
                  <span className={`px-2 py-0.5 rounded-full text-xs ${activeTab === tab.key ? 'bg-white/20' : 'bg-gray-100'}`}>{tab.count}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Orders List */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-4">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order, i) => (
                <OrderCard key={order.id} order={order} onViewDetails={() => toast.success(`View ${order.id}`)} onUpdateStatus={handleUpdateStatus} />
              ))
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
                <p className="text-gray-500">Orders matching your criteria will appear here</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
