'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  BarChart3, TrendingUp, TrendingDown, DollarSign, Package, Users, Eye,
  ShoppingBag, ChevronRight, Calendar, Download, RefreshCw, ArrowUpRight,
  PieChart, Activity, Target, Zap, Star, Clock, MapPin,
} from 'lucide-react';

const StatCard = ({ title, value, change, changeType, icon: Icon, color }: any) => (
  <motion.div whileHover={{ y: -4 }} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-xl bg-${color}-50`}><Icon className={`w-6 h-6 text-${color}-600`} /></div>
      <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${changeType === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
        {changeType === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}{change}
      </span>
    </div>
    <p className="text-sm text-gray-500 mb-1">{title}</p>
    <p className="text-2xl font-bold text-gray-900">{value}</p>
  </motion.div>
);

const MiniChart = ({ data, color }: { data: number[]; color: string }) => (
  <div className="flex items-end gap-1 h-12">
    {data.map((v, i) => (
      <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${v}%` }} transition={{ delay: i * 0.05 }} className={`flex-1 ${color} rounded-sm`} />
    ))}
  </div>
);

export default function SellerAnalytics() {
  const [period, setPeriod] = useState('7d');
  const stats = [
    { title: 'Total Revenue', value: '₹24,56,890', change: '+18.2%', changeType: 'up', icon: DollarSign, color: 'green' },
    { title: 'Orders', value: '1,284', change: '+12.5%', changeType: 'up', icon: ShoppingBag, color: 'blue' },
    { title: 'Page Views', value: '45,678', change: '+8.3%', changeType: 'up', icon: Eye, color: 'purple' },
    { title: 'Conversion Rate', value: '3.2%', change: '-0.5%', changeType: 'down', icon: Target, color: 'amber' },
  ];
  const topProducts = [
    { name: 'Industrial LED 500W', sales: 456, revenue: '₹34.2L', growth: 23 },
    { name: 'Copper Wire 4mm', sales: 312, revenue: '₹54.6L', growth: 18 },
    { name: 'Safety Helmets', sales: 289, revenue: '₹4.3L', growth: 12 },
    { name: 'PVC Pipes 2"', sales: 234, revenue: '₹8.1L', growth: -5 },
    { name: 'Industrial Motor 5HP', sales: 156, revenue: '₹19.5L', growth: 8 },
  ];
  const topRegions = [
    { region: 'Maharashtra', orders: 456, percentage: 35 },
    { region: 'Gujarat', orders: 312, percentage: 24 },
    { region: 'Delhi NCR', orders: 234, percentage: 18 },
    { region: 'Karnataka', orders: 156, percentage: 12 },
    { region: 'Tamil Nadu', orders: 126, percentage: 11 },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Link href="/seller" className="hover:text-blue-600">Dashboard</Link><ChevronRight className="w-4 h-4" /><span className="text-gray-900 font-medium">Analytics</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3"><BarChart3 className="w-8 h-8 text-blue-500" /> Analytics Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-white rounded-xl border p-1">
              {['24h', '7d', '30d', '90d', '1y'].map(p => (
                <button key={p} onClick={() => setPeriod(p)} className={`px-4 py-2 rounded-lg text-sm font-medium ${period === p ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}>{p}</button>
              ))}
            </div>
            <button className="p-2.5 bg-white border rounded-xl hover:bg-gray-50"><Download className="w-5 h-5 text-gray-600" /></button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((s, i) => <StatCard key={i} {...s} />)}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 bg-white rounded-2xl border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Revenue Trend</h2>
              <select className="px-3 py-1.5 border rounded-lg text-sm bg-white">
                <option>Revenue</option><option>Orders</option><option>Views</option>
              </select>
            </div>
            <div className="h-64 flex items-end gap-2">
              {[65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88, 72].map((v, i) => (
                <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${v}%` }} transition={{ delay: i * 0.05 }} className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg relative group cursor-pointer">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100">₹{Math.round(v * 0.3)}L</div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-gray-500">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => <span key={m}>{m}</span>)}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Status</h2>
            <div className="relative w-40 h-40 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="#E5E7EB" strokeWidth="12" fill="none" />
                <circle cx="80" cy="80" r="70" stroke="#22C55E" strokeWidth="12" fill="none" strokeDasharray="440" strokeDashoffset="110" strokeLinecap="round" />
                <circle cx="80" cy="80" r="70" stroke="#3B82F6" strokeWidth="12" fill="none" strokeDasharray="440" strokeDashoffset="330" strokeLinecap="round" />
                <circle cx="80" cy="80" r="70" stroke="#F59E0B" strokeWidth="12" fill="none" strokeDasharray="440" strokeDashoffset="396" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <p className="text-2xl font-bold">1,284</p><p className="text-xs text-gray-500">Total</p>
              </div>
            </div>
            <div className="space-y-2">
              {[{ l: 'Delivered', c: 'bg-green-500', v: 75 }, { l: 'In Transit', c: 'bg-blue-500', v: 15 }, { l: 'Pending', c: 'bg-amber-500', v: 10 }].map(s => (
                <div key={s.l} className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><span className={`w-3 h-3 rounded-full ${s.c}`} /><span className="text-sm text-gray-600">{s.l}</span></div>
                  <span className="text-sm font-medium">{s.v}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Top Products</h2>
            <div className="space-y-4">
              {topProducts.map((p, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50">
                  <span className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-sm font-bold text-gray-600">{i + 1}</span>
                  <div className="flex-1"><p className="font-medium text-gray-900">{p.name}</p><p className="text-xs text-gray-500">{p.sales} sold</p></div>
                  <div className="text-right"><p className="font-bold text-gray-900">{p.revenue}</p><span className={`text-xs ${p.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>{p.growth > 0 ? '+' : ''}{p.growth}%</span></div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><MapPin className="w-5 h-5 text-gray-500" /> Top Regions</h2>
            <div className="space-y-4">
              {topRegions.map((r, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between"><span className="text-sm font-medium text-gray-700">{r.region}</span><span className="text-sm text-gray-500">{r.orders} orders ({r.percentage}%)</span></div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${r.percentage}%` }} transition={{ delay: i * 0.1 }} className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" /></div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
