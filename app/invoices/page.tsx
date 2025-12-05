'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileText, Download, Printer, Mail, ChevronRight, Plus, Trash2, Search,
  Filter, Eye, Calendar, CheckCircle, Clock, XCircle, Building, IndianRupee,
} from 'lucide-react';
import toast from 'react-hot-toast';

const StatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { bg: string; text: string; icon: any }> = {
    paid: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle },
    pending: { bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
    overdue: { bg: 'bg-red-50', text: 'text-red-700', icon: XCircle },
  };
  const { bg, text, icon: Icon } = config[status] || config.pending;
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${bg} ${text}`}><Icon className="w-3 h-3" />{status.charAt(0).toUpperCase() + status.slice(1)}</span>;
};

const InvoiceRow = ({ invoice, onView, onDownload }: any) => (
  <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hover:bg-gray-50">
    <td className="px-4 py-4"><input type="checkbox" className="w-4 h-4 rounded border-gray-300" /></td>
    <td className="px-4 py-4"><span className="font-mono text-sm font-medium text-blue-600">{invoice.number}</span></td>
    <td className="px-4 py-4">
      <div><p className="font-medium text-gray-900">{invoice.customer}</p><p className="text-xs text-gray-500">{invoice.email}</p></div>
    </td>
    <td className="px-4 py-4 text-sm text-gray-600">{invoice.date}</td>
    <td className="px-4 py-4 text-sm text-gray-600">{invoice.dueDate}</td>
    <td className="px-4 py-4 font-semibold text-gray-900">{invoice.amount}</td>
    <td className="px-4 py-4"><StatusBadge status={invoice.status} /></td>
    <td className="px-4 py-4">
      <div className="flex items-center gap-1">
        <button onClick={() => onView(invoice)} className="p-2 hover:bg-blue-50 rounded-lg text-blue-600"><Eye className="w-4 h-4" /></button>
        <button onClick={() => onDownload(invoice)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"><Download className="w-4 h-4" /></button>
        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"><Mail className="w-4 h-4" /></button>
      </div>
    </td>
  </motion.tr>
);

export default function InvoicesPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const invoices = [
    { id: '1', number: 'INV-2024-001', customer: 'TechCorp Industries', email: 'accounts@techcorp.com', date: 'Dec 4, 2024', dueDate: 'Dec 19, 2024', amount: '₹1,18,000', status: 'paid', orderId: 'ORD-2024-1256' },
    { id: '2', number: 'INV-2024-002', customer: 'BuildWell Construction', email: 'finance@buildwell.com', date: 'Dec 3, 2024', dueDate: 'Dec 18, 2024', amount: '₹35,900', status: 'pending', orderId: 'ORD-2024-1255' },
    { id: '3', number: 'INV-2024-003', customer: 'Global Traders Ltd', email: 'pay@globaltraders.com', date: 'Dec 1, 2024', dueDate: 'Dec 16, 2024', amount: '₹2,06,500', status: 'paid', orderId: 'ORD-2024-1254' },
    { id: '4', number: 'INV-2024-004', customer: 'Metro Supplies', email: 'accounts@metro.com', date: 'Nov 28, 2024', dueDate: 'Dec 13, 2024', amount: '₹75,000', status: 'overdue', orderId: 'ORD-2024-1250' },
    { id: '5', number: 'INV-2024-005', customer: 'SafetyFirst Ltd', email: 'billing@safetyfirst.com', date: 'Nov 25, 2024', dueDate: 'Dec 10, 2024', amount: '₹45,000', status: 'paid', orderId: 'ORD-2024-1248' },
  ];

  const stats = {
    total: '₹4,80,400', paid: '₹3,69,500', pending: '₹35,900', overdue: '₹75,000',
    count: { total: 5, paid: 3, pending: 1, overdue: 1 }
  };

  const tabs = [
    { id: 'all', label: 'All', count: stats.count.total },
    { id: 'paid', label: 'Paid', count: stats.count.paid },
    { id: 'pending', label: 'Pending', count: stats.count.pending },
    { id: 'overdue', label: 'Overdue', count: stats.count.overdue },
  ];

  const filteredInvoices = invoices.filter(inv => {
    if (activeTab !== 'all' && inv.status !== activeTab) return false;
    if (searchQuery && !inv.number.toLowerCase().includes(searchQuery.toLowerCase()) && !inv.customer.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Link href="/seller" className="hover:text-blue-600">Dashboard</Link><ChevronRight className="w-4 h-4" /><span className="text-gray-900 font-medium">Invoices</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3"><FileText className="w-8 h-8 text-indigo-500" /> Invoices</h1>
          </div>
          <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 flex items-center gap-2 shadow-lg shadow-indigo-500/25">
            <Plus className="w-4 h-4" /> Create Invoice
          </button>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { l: 'Total Invoiced', v: stats.total, c: 'blue', i: FileText },
            { l: 'Paid', v: stats.paid, c: 'green', i: CheckCircle },
            { l: 'Pending', v: stats.pending, c: 'amber', i: Clock },
            { l: 'Overdue', v: stats.overdue, c: 'red', i: XCircle },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-xl border p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg bg-${s.c}-50`}><s.i className={`w-5 h-5 text-${s.c}-600`} /></div>
                <span className="text-sm text-gray-500">{s.l}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{s.v}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="p-4 border-b flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search invoices..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="flex gap-2">
              {tabs.map(t => (
                <button key={t.id} onClick={() => setActiveTab(t.id)} className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${activeTab === t.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {t.label} <span className={`px-1.5 py-0.5 rounded-full text-xs ${activeTab === t.id ? 'bg-white/20' : 'bg-gray-200'}`}>{t.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left"><input type="checkbox" className="w-4 h-4 rounded border-gray-300" /></th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Invoice #</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Due Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredInvoices.map(inv => (
                  <InvoiceRow key={inv.id} invoice={inv} onView={() => toast.success('View invoice')} onDownload={() => toast.success('Downloading...')} />
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
