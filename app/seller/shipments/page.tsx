'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Truck, ChevronRight, Search, Package, MapPin, Clock, CheckCircle, AlertCircle, Eye, Copy, Filter, Calendar, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

const StatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { bg: string; text: string; icon: any }> = {
    pending: { bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
    shipped: { bg: 'bg-blue-50', text: 'text-blue-700', icon: Truck },
    transit: { bg: 'bg-indigo-50', text: 'text-indigo-700', icon: Package },
    delivered: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle },
    failed: { bg: 'bg-red-50', text: 'text-red-700', icon: AlertCircle },
  };
  const { bg, text, icon: Icon } = config[status] || config.pending;
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${bg} ${text}`}><Icon className="w-3 h-3" />{status.charAt(0).toUpperCase() + status.slice(1)}</span>;
};

export default function SellerShipmentsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const shipments = [
    { id: 'SHP-001', order: 'ORD-2024-1256', tracking: 'BD123456789IN', carrier: 'BlueDart', status: 'transit', buyer: 'TechCorp Industries', destination: 'Mumbai, MH', date: 'Dec 4, 2024', eta: 'Dec 8, 2024', items: 2 },
    { id: 'SHP-002', order: 'ORD-2024-1255', tracking: 'DL987654321IN', carrier: 'Delhivery', status: 'shipped', buyer: 'BuildWell Construction', destination: 'Pune, MH', date: 'Dec 5, 2024', eta: 'Dec 10, 2024', items: 1 },
    { id: 'SHP-003', order: 'ORD-2024-1254', tracking: 'EK456789123IN', carrier: 'Ekart', status: 'delivered', buyer: 'Global Traders', destination: 'Delhi, DL', date: 'Dec 1, 2024', eta: 'Dec 5, 2024', items: 3 },
    { id: 'SHP-004', order: 'ORD-2024-1253', tracking: 'SP789123456IN', carrier: 'Shadowfax', status: 'pending', buyer: 'Metro Supplies', destination: 'Chennai, TN', date: 'Dec 5, 2024', eta: 'Dec 12, 2024', items: 1 },
    { id: 'SHP-005', order: 'ORD-2024-1252', tracking: 'XP321654987IN', carrier: 'XpressBees', status: 'failed', buyer: 'SafetyFirst Ltd', destination: 'Bangalore, KA', date: 'Dec 2, 2024', eta: 'Dec 7, 2024', items: 2 },
  ];

  const stats = { total: shipments.length, pending: 1, transit: 1, delivered: 1, failed: 1 };

  const tabs = [
    { id: 'all', label: 'All', count: stats.total },
    { id: 'pending', label: 'Pending', count: stats.pending },
    { id: 'transit', label: 'In Transit', count: stats.transit },
    { id: 'delivered', label: 'Delivered', count: stats.delivered },
  ];

  const filteredShipments = shipments.filter(s => {
    if (activeTab !== 'all' && s.status !== activeTab) return false;
    if (searchQuery && !s.tracking.toLowerCase().includes(searchQuery.toLowerCase()) && !s.order.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link href="/seller" className="hover:text-blue-600">Dashboard</Link><ChevronRight className="w-4 h-4" /><span className="text-gray-900 font-medium">Shipments</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3"><Truck className="w-8 h-8 text-indigo-500" /> Shipments</h1>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[{ l: 'Total', v: stats.total, c: 'blue' }, { l: 'Pending', v: stats.pending, c: 'amber' }, { l: 'In Transit', v: stats.transit, c: 'indigo' }, { l: 'Delivered', v: stats.delivered, c: 'green' }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-xl border p-4">
              <p className="text-sm text-gray-500 mb-1">{s.l}</p>
              <p className="text-2xl font-bold text-gray-900">{s.v}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="p-4 border-b flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search by tracking or order..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="flex gap-2">
              {tabs.map(t => (
                <button key={t.id} onClick={() => setActiveTab(t.id)} className={`px-4 py-2.5 rounded-xl text-sm font-medium ${activeTab === t.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  {t.label} ({t.count})
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Shipment</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Tracking</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Buyer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Destination</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">ETA</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredShipments.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-900">{s.id}</p>
                      <p className="text-xs text-gray-500">{s.order}</p>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm">{s.tracking}</span>
                        <button onClick={() => { navigator.clipboard.writeText(s.tracking); toast.success('Copied!'); }} className="p-1 hover:bg-gray-100 rounded"><Copy className="w-3 h-3 text-gray-400" /></button>
                      </div>
                      <p className="text-xs text-gray-500">{s.carrier}</p>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">{s.buyer}</td>
                    <td className="px-4 py-4 text-sm text-gray-600 flex items-center gap-1"><MapPin className="w-3 h-3" /> {s.destination}</td>
                    <td className="px-4 py-4"><StatusBadge status={s.status} /></td>
                    <td className="px-4 py-4 text-sm text-gray-600">{s.eta}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-1">
                        <Link href={`/tracking?t=${s.tracking}`} className="p-2 hover:bg-gray-100 rounded-lg"><Eye className="w-4 h-4 text-gray-500" /></Link>
                        <a href="#" className="p-2 hover:bg-gray-100 rounded-lg"><ExternalLink className="w-4 h-4 text-gray-500" /></a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
