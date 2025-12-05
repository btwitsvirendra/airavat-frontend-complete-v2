'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, Check, CheckCheck, Trash2, Settings, Filter, ChevronRight, Package,
  MessageSquare, FileText, CreditCard, Truck, AlertCircle, Star, Clock,
  X, MoreHorizontal, Eye, Archive, Pin, Volume2, VolumeX, RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';

// Skeleton
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-pulse ${className}`} />
);

// Notification Type Config
const notificationTypes = {
  order: { icon: Package, color: 'blue', bg: 'bg-blue-50', text: 'text-blue-600' },
  message: { icon: MessageSquare, color: 'green', bg: 'bg-green-50', text: 'text-green-600' },
  rfq: { icon: FileText, color: 'purple', bg: 'bg-purple-50', text: 'text-purple-600' },
  payment: { icon: CreditCard, color: 'emerald', bg: 'bg-emerald-50', text: 'text-emerald-600' },
  shipping: { icon: Truck, color: 'indigo', bg: 'bg-indigo-50', text: 'text-indigo-600' },
  alert: { icon: AlertCircle, color: 'red', bg: 'bg-red-50', text: 'text-red-600' },
  review: { icon: Star, color: 'amber', bg: 'bg-amber-50', text: 'text-amber-600' },
  system: { icon: Bell, color: 'gray', bg: 'bg-gray-50', text: 'text-gray-600' },
};

// Notification Item
const NotificationItem = ({ notification, onMarkRead, onDelete, onPin }: any) => {
  const [showActions, setShowActions] = useState(false);
  const config = notificationTypes[notification.type as keyof typeof notificationTypes] || notificationTypes.system;
  const Icon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`relative p-4 border-b border-gray-50 hover:bg-gray-50 transition-all group ${!notification.read ? 'bg-blue-50/50' : ''}`}
    >
      {/* Unread Indicator */}
      {!notification.read && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r" />
      )}
      
      {/* Pinned Indicator */}
      {notification.pinned && (
        <Pin className="absolute top-2 right-2 w-3 h-3 text-amber-500 fill-current" />
      )}

      <div className="flex gap-4">
        {/* Icon */}
        <div className={`p-3 rounded-xl ${config.bg} flex-shrink-0`}>
          <Icon className={`w-5 h-5 ${config.text}`} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className={`font-semibold text-gray-900 ${!notification.read ? '' : 'font-medium'}`}>
                {notification.title}
              </h4>
              <p className="text-sm text-gray-600 mt-0.5 line-clamp-2">{notification.message}</p>
            </div>
            <span className="text-xs text-gray-400 flex-shrink-0">{notification.time}</span>
          </div>

          {/* Action Link */}
          {notification.actionUrl && (
            <Link href={notification.actionUrl} className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium mt-2">
              {notification.actionText || 'View Details'} <ChevronRight className="w-4 h-4" />
            </Link>
          )}

          {/* Quick Actions */}
          <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
            {!notification.read && (
              <button onClick={() => onMarkRead(notification.id)} className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 rounded flex items-center gap-1">
                <Check className="w-3 h-3" /> Mark as read
              </button>
            )}
            <button onClick={() => onPin(notification.id)} className="px-2 py-1 text-xs text-gray-600 hover:bg-gray-200 rounded flex items-center gap-1">
              <Pin className="w-3 h-3" /> {notification.pinned ? 'Unpin' : 'Pin'}
            </button>
            <button onClick={() => onDelete(notification.id)} className="px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded flex items-center gap-1">
              <Trash2 className="w-3 h-3" /> Delete
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Notification Group
const NotificationGroup = ({ title, notifications, onMarkRead, onDelete, onPin }: any) => (
  <div className="mb-6">
    <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide bg-gray-50 sticky top-0 z-10">
      {title}
    </h3>
    <AnimatePresence>
      {notifications.map((notification: any) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onMarkRead={onMarkRead}
          onDelete={onDelete}
          onPin={onPin}
        />
      ))}
    </AnimatePresence>
  </div>
);

export default function NotificationsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setNotifications([
        // Today
        { id: '1', type: 'order', title: 'New Order Received', message: 'TechCorp Industries placed an order for 200 units of Industrial LED 500W', time: '5 mins ago', read: false, actionUrl: '/seller/orders/ORD-2024-1256', actionText: 'View Order', group: 'today' },
        { id: '2', type: 'message', title: 'New Message', message: 'BrightTech Industries sent you a message regarding your RFQ', time: '1 hour ago', read: false, actionUrl: '/messages', group: 'today' },
        { id: '3', type: 'rfq', title: 'Quote Received', message: 'MetalCraft Supplies submitted a quote for your Steel Sheets RFQ', time: '2 hours ago', read: true, actionUrl: '/buyer/rfq/RFQ-2024-088', group: 'today' },
        { id: '4', type: 'shipping', title: 'Order Shipped', message: 'Your order ORD-2024-1254 has been shipped via BlueDart', time: '3 hours ago', read: false, actionUrl: '/buyer/orders/ORD-2024-1254', group: 'today' },
        // Yesterday
        { id: '5', type: 'payment', title: 'Payment Received', message: 'Payment of ₹1,18,000 received for order ORD-2024-1250', time: 'Yesterday', read: true, actionUrl: '/wallet', group: 'yesterday' },
        { id: '6', type: 'review', title: 'New Review', message: 'GlobalTraders left a 5-star review on Industrial LED 500W', time: 'Yesterday', read: true, actionUrl: '/reviews', group: 'yesterday' },
        { id: '7', type: 'alert', title: 'Low Stock Alert', message: 'Safety Helmets Yellow is running low (15 units remaining)', time: 'Yesterday', read: true, actionUrl: '/seller/inventory', group: 'yesterday' },
        // This Week
        { id: '8', type: 'rfq', title: 'RFQ Expiring Soon', message: 'Your RFQ for Packaging Materials expires in 2 days', time: '2 days ago', read: true, actionUrl: '/buyer/rfq/RFQ-2024-086', group: 'week' },
        { id: '9', type: 'system', title: 'Account Verified', message: 'Your business account has been verified successfully', time: '3 days ago', read: true, pinned: true, group: 'week' },
        { id: '10', type: 'order', title: 'Order Delivered', message: 'Order ORD-2024-1245 has been delivered successfully', time: '4 days ago', read: true, actionUrl: '/buyer/orders/ORD-2024-1245', group: 'week' },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'unread', label: 'Unread' },
    { key: 'order', label: 'Orders' },
    { key: 'message', label: 'Messages' },
    { key: 'rfq', label: 'RFQs' },
    { key: 'payment', label: 'Payments' },
  ];

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'unread') return !n.read;
    return n.type === activeFilter;
  });

  const groupedNotifications = {
    today: filteredNotifications.filter(n => n.group === 'today'),
    yesterday: filteredNotifications.filter(n => n.group === 'yesterday'),
    week: filteredNotifications.filter(n => n.group === 'week'),
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    toast.success('Marked as read');
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const handleDelete = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    toast.success('Notification deleted');
  };

  const handlePin = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
        <div className="max-w-3xl mx-auto">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="flex gap-2 mb-6">{[1,2,3,4,5].map(i => <Skeleton key={i} className="h-8 w-20 rounded-full" />)}</div>
          <div className="bg-white rounded-2xl">
            {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-24 border-b border-gray-50" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="p-6 lg:p-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <Bell className="w-8 h-8 text-blue-500" />
                  Notifications
                  {unreadCount > 0 && (
                    <span className="px-2.5 py-1 bg-red-500 text-white text-sm font-bold rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </h1>
                <p className="text-gray-500 mt-1">Stay updated with your orders, messages, and more</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={handleMarkAllRead} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-xl text-sm font-medium flex items-center gap-2">
                  <CheckCheck className="w-4 h-4" /> Mark all read
                </button>
                <button onClick={() => setShowSettings(!showSettings)} className="p-2 hover:bg-gray-100 rounded-xl">
                  <Settings className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Filters */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {filters.map(filter => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    activeFilter === filter.key
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {filter.label}
                  {filter.key === 'unread' && unreadCount > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full">{unreadCount}</span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Notifications List */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {filteredNotifications.length > 0 ? (
              <>
                {groupedNotifications.today.length > 0 && (
                  <NotificationGroup title="Today" notifications={groupedNotifications.today} onMarkRead={handleMarkRead} onDelete={handleDelete} onPin={handlePin} />
                )}
                {groupedNotifications.yesterday.length > 0 && (
                  <NotificationGroup title="Yesterday" notifications={groupedNotifications.yesterday} onMarkRead={handleMarkRead} onDelete={handleDelete} onPin={handlePin} />
                )}
                {groupedNotifications.week.length > 0 && (
                  <NotificationGroup title="This Week" notifications={groupedNotifications.week} onMarkRead={handleMarkRead} onDelete={handleDelete} onPin={handlePin} />
                )}
              </>
            ) : (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bell className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No notifications</h3>
                <p className="text-gray-500">You're all caught up! Check back later for updates.</p>
              </div>
            )}
          </motion.div>

          {/* Settings Panel */}
          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Notification Settings</h3>
                  <button onClick={() => setShowSettings(false)} className="p-1 hover:bg-gray-100 rounded">
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                <div className="space-y-4">
                  {['Orders & Shipping', 'Messages', 'RFQ Updates', 'Payments', 'System Alerts'].map((setting, i) => (
                    <div key={i} className="flex items-center justify-between py-2">
                      <span className="text-gray-700">{setting}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
