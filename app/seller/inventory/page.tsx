'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, Search, Filter, ChevronRight, AlertCircle, TrendingUp, TrendingDown,
  Plus, Minus, Edit2, History, Download, Upload, BarChart3, RefreshCw, Bell,
  CheckCircle, XCircle, Clock, ArrowUpDown, Eye, Settings,
} from 'lucide-react';
import toast from 'react-hot-toast';

const StockBadge = ({ stock, minStock }: { stock: number; minStock: number }) => {
  if (stock === 0) return <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">Out of Stock</span>;
  if (stock <= minStock) return <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full">Low Stock</span>;
  return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">In Stock</span>;
};

const StockBar = ({ stock, minStock, maxStock }: { stock: number; minStock: number; maxStock: number }) => {
  const percentage = Math.min(100, (stock / maxStock) * 100);
  const color = stock === 0 ? 'bg-red-500' : stock <= minStock ? 'bg-amber-500' : 'bg-green-500';
  return (
    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: `${percentage}%` }} className={`h-full ${color} rounded-full`} />
    </div>
  );
};

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAdjustModal, setShowAdjustModal] = useState<string | null>(null);
  const [adjustmentQty, setAdjustmentQty] = useState(0);
  const [adjustmentType, setAdjustmentType] = useState<'add' | 'remove'>('add');

  const inventory = [
    { id: '1', name: 'Industrial LED Light 500W', sku: 'LED-500W-001', stock: 156, minStock: 50, maxStock: 500, reserved: 12, incoming: 200, price: '₹750', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' },
    { id: '2', name: 'Copper Wire 4mm', sku: 'CW-4MM-001', stock: 2500, minStock: 500, maxStock: 5000, reserved: 300, incoming: 0, price: '₹175/m', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
    { id: '3', name: 'Safety Helmet Yellow', sku: 'SH-YLW-001', stock: 45, minStock: 100, maxStock: 500, reserved: 20, incoming: 200, price: '₹150', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=100' },
    { id: '4', name: 'PVC Pipe 2 Inch', sku: 'PVC-2IN-001', stock: 0, minStock: 200, maxStock: 1000, reserved: 0, incoming: 500, price: '₹35/ft', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100' },
    { id: '5', name: 'Industrial Motor 5HP', sku: 'MOT-5HP-001', stock: 23, minStock: 10, maxStock: 50, reserved: 5, incoming: 0, price: '₹12,500', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100' },
    { id: '6', name: 'Steel Sheet 2mm', sku: 'SS-2MM-001', stock: 500, minStock: 100, maxStock: 1000, reserved: 50, incoming: 0, price: '₹85/kg', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
  ];

  const stats = {
    total: inventory.length,
    inStock: inventory.filter(i => i.stock > i.minStock).length,
    lowStock: inventory.filter(i => i.stock > 0 && i.stock <= i.minStock).length,
    outOfStock: inventory.filter(i => i.stock === 0).length,
  };

  const filteredInventory = inventory.filter(item => {
    if (filterStatus === 'low' && (item.stock === 0 || item.stock > item.minStock)) return false;
    if (filterStatus === 'out' && item.stock !== 0) return false;
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase()) && !item.sku.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleAdjust = (id: string) => {
    toast.success(`Stock ${adjustmentType === 'add' ? 'added' : 'removed'}: ${adjustmentQty} units`);
    setShowAdjustModal(null);
    setAdjustmentQty(0);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Link href="/seller" className="hover:text-blue-600">Dashboard</Link><ChevronRight className="w-4 h-4" /><span className="text-gray-900 font-medium">Inventory</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3"><Package className="w-8 h-8 text-purple-500" /> Inventory Management</h1>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2.5 border rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-50"><Upload className="w-4 h-4" /> Import</button>
            <button className="px-4 py-2.5 border rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-50"><Download className="w-4 h-4" /> Export</button>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { l: 'Total Products', v: stats.total, i: Package, c: 'blue' },
            { l: 'In Stock', v: stats.inStock, i: CheckCircle, c: 'green' },
            { l: 'Low Stock', v: stats.lowStock, i: AlertCircle, c: 'amber' },
            { l: 'Out of Stock', v: stats.outOfStock, i: XCircle, c: 'red' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-xl border p-4 flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-${s.c}-50`}><s.i className={`w-5 h-5 text-${s.c}-600`} /></div>
              <div><p className="text-2xl font-bold text-gray-900">{s.v}</p><p className="text-xs text-gray-500">{s.l}</p></div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="p-4 border-b flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search by name or SKU..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500" />
            </div>
            <div className="flex gap-2">
              {['all', 'low', 'out'].map(f => (
                <button key={f} onClick={() => setFilterStatus(f)} className={`px-4 py-2.5 rounded-xl text-sm font-medium ${filterStatus === f ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {f === 'all' ? 'All' : f === 'low' ? 'Low Stock' : 'Out of Stock'}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">SKU</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Stock Level</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Reserved</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Incoming</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredInventory.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden relative bg-gray-100">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div><p className="font-medium text-gray-900">{item.name}</p><p className="text-xs text-gray-500">{item.price}</p></div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600 font-mono">{item.sku}</td>
                    <td className="px-4 py-4">
                      <div className="w-32">
                        <div className="flex justify-between text-sm mb-1"><span className="font-medium">{item.stock}</span><span className="text-gray-400">/{item.maxStock}</span></div>
                        <StockBar stock={item.stock} minStock={item.minStock} maxStock={item.maxStock} />
                      </div>
                    </td>
                    <td className="px-4 py-4"><StockBadge stock={item.stock} minStock={item.minStock} /></td>
                    <td className="px-4 py-4 text-sm text-gray-600">{item.reserved}</td>
                    <td className="px-4 py-4">
                      {item.incoming > 0 ? (
                        <span className="text-sm text-blue-600 font-medium flex items-center gap-1"><Clock className="w-3 h-3" /> +{item.incoming}</span>
                      ) : <span className="text-gray-400">-</span>}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <button onClick={() => setShowAdjustModal(item.id)} className="p-2 hover:bg-purple-50 rounded-lg text-purple-600" title="Adjust"><Edit2 className="w-4 h-4" /></button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500" title="History"><History className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Adjust Stock Modal */}
        <AnimatePresence>
          {showAdjustModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAdjustModal(null)}>
              <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-white rounded-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold mb-4">Adjust Stock</h2>
                <div className="flex gap-2 mb-4">
                  <button onClick={() => setAdjustmentType('add')} className={`flex-1 py-2 rounded-lg font-medium flex items-center justify-center gap-2 ${adjustmentType === 'add' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}><Plus className="w-4 h-4" /> Add</button>
                  <button onClick={() => setAdjustmentType('remove')} className={`flex-1 py-2 rounded-lg font-medium flex items-center justify-center gap-2 ${adjustmentType === 'remove' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}><Minus className="w-4 h-4" /> Remove</button>
                </div>
                <input type="number" value={adjustmentQty} onChange={e => setAdjustmentQty(parseInt(e.target.value) || 0)} placeholder="Quantity" className="w-full px-4 py-3 border rounded-xl mb-4 text-center text-2xl font-bold" />
                <input type="text" placeholder="Reason (optional)" className="w-full px-4 py-3 border rounded-xl mb-4" />
                <div className="flex gap-3">
                  <button onClick={() => setShowAdjustModal(null)} className="flex-1 py-3 border rounded-xl font-medium">Cancel</button>
                  <button onClick={() => handleAdjust(showAdjustModal)} className="flex-1 py-3 bg-purple-600 text-white rounded-xl font-medium">Confirm</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
