'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Plus, Search, Filter, ChevronRight, ChevronDown, Clock, CheckCircle,
  XCircle, Users, MessageSquare, Eye, Calendar, Package, MapPin, DollarSign,
  AlertCircle, Star, ArrowRight, MoreHorizontal, Trash2, Copy, Send, Award,
} from 'lucide-react';
import toast from 'react-hot-toast';

// Skeleton
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-pulse ${className}`} />
);

// RFQ Status Badge
const RFQStatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { bg: string; text: string; icon: any }> = {
    active: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle },
    pending: { bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
    closed: { bg: 'bg-gray-50', text: 'text-gray-600', icon: XCircle },
    awarded: { bg: 'bg-purple-50', text: 'text-purple-700', icon: Award },
    expired: { bg: 'bg-red-50', text: 'text-red-700', icon: AlertCircle },
  };
  const { bg, text, icon: Icon } = config[status] || config.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${bg} ${text}`}>
      <Icon className="w-3.5 h-3.5" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// Quote Card
const QuoteCard = ({ quote, onSelect }: { quote: any; onSelect: () => void }) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all">
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
          {quote.supplier.name.split(' ').map((n: string) => n[0]).join('')}
        </div>
        <div>
          <p className="font-medium text-gray-900">{quote.supplier.name}</p>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              <Star className="w-3 h-3 text-amber-500 fill-current" />
              <span className="text-xs text-gray-500">{quote.supplier.rating}</span>
            </div>
            {quote.supplier.verified && (
              <span className="text-xs text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">Verified</span>
            )}
          </div>
        </div>
      </div>
      <p className="text-xl font-bold text-gray-900">{quote.price}</p>
    </div>
    <div className="grid grid-cols-2 gap-2 text-sm mb-3">
      <div className="flex items-center gap-1 text-gray-500">
        <Clock className="w-3.5 h-3.5" />
        <span>Delivery: {quote.deliveryDays} days</span>
      </div>
      <div className="flex items-center gap-1 text-gray-500">
        <Package className="w-3.5 h-3.5" />
        <span>MOQ: {quote.moq}</span>
      </div>
    </div>
    {quote.note && <p className="text-xs text-gray-600 bg-gray-50 p-2 rounded-lg mb-3">{quote.note}</p>}
    <div className="flex items-center gap-2">
      <button onClick={onSelect} className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
        Select Quote
      </button>
      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
        <MessageSquare className="w-4 h-4 text-gray-500" />
      </button>
    </div>
  </motion.div>
);

// RFQ Card
const RFQCard = ({ rfq, onViewDetails }: { rfq: any; onViewDetails: () => void }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showQuotes, setShowQuotes] = useState(false);

  const daysLeft = Math.max(0, Math.ceil((new Date(rfq.expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));

  return (
    <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg transition-all">
      {/* Header */}
      <div className="p-5 border-b border-gray-50">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900">{rfq.title}</h3>
              <button onClick={() => navigator.clipboard.writeText(rfq.id)} className="p-1 hover:bg-gray-100 rounded">
                <Copy className="w-3.5 h-3.5 text-gray-400" />
              </button>
            </div>
            <p className="text-sm text-gray-500">{rfq.id} • Created {rfq.createdAt}</p>
          </div>
          <div className="flex items-center gap-3">
            <RFQStatusBadge status={rfq.status} />
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreHorizontal className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Products */}
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-2">{rfq.products.length} Product{rfq.products.length > 1 ? 's' : ''}</p>
          <div className="flex flex-wrap gap-2">
            {rfq.products.slice(0, 3).map((p: any, i: number) => (
              <span key={i} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm">{p.name} ({p.quantity} {p.unit})</span>
            ))}
            {rfq.products.length > 3 && (
              <span className="px-3 py-1.5 bg-gray-100 text-gray-500 rounded-lg text-sm">+{rfq.products.length - 3} more</span>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 rounded-xl mb-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{rfq.quotesCount}</p>
            <p className="text-xs text-gray-500">Quotes</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{rfq.viewsCount}</p>
            <p className="text-xs text-gray-500">Views</p>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-bold ${daysLeft <= 2 ? 'text-red-600' : 'text-gray-900'}`}>{daysLeft}</p>
            <p className="text-xs text-gray-500">Days Left</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{rfq.budget || '-'}</p>
            <p className="text-xs text-gray-500">Budget</p>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-gray-400" /> {rfq.deliveryLocation}</span>
          <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-gray-400" /> By {rfq.deliveryDate}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button onClick={() => setShowQuotes(!showQuotes)} className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
            <Users className="w-4 h-4" />
            {showQuotes ? 'Hide' : 'View'} {rfq.quotesCount} Quotes
            <ChevronDown className={`w-4 h-4 transition-transform ${showQuotes ? 'rotate-180' : ''}`} />
          </button>
          <div className="flex items-center gap-2">
            {rfq.status === 'active' && (
              <button className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium flex items-center gap-1">
                <Send className="w-4 h-4" /> Resend
              </button>
            )}
            <button onClick={onViewDetails} className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 flex items-center gap-1">
              View Details <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quotes Section */}
        <AnimatePresence>
          {showQuotes && rfq.quotes && rfq.quotes.length > 0 && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="pt-4 mt-4 border-t border-gray-100">
                <h4 className="font-medium text-gray-900 mb-3">Received Quotes</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {rfq.quotes.map((quote: any, i: number) => (
                    <QuoteCard key={i} quote={quote} onSelect={() => toast.success(`Selected quote from ${quote.supplier.name}`)} />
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

export default function BuyerRFQPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [rfqs, setRfqs] = useState<any[]>([]);

  useEffect(() => {
    setTimeout(() => {
      setRfqs([
        {
          id: 'RFQ-2024-089',
          title: 'Industrial LED Lighting Equipment',
          status: 'active',
          createdAt: '2 days ago',
          expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
          products: [
            { name: 'LED Light 500W', quantity: 200, unit: 'pieces' },
            { name: 'LED Driver 100W', quantity: 200, unit: 'pieces' },
          ],
          quotesCount: 8,
          viewsCount: 45,
          budget: '₹2L',
          deliveryLocation: 'Mumbai, Maharashtra',
          deliveryDate: 'Dec 20, 2024',
          quotes: [
            { supplier: { name: 'BrightTech Industries', rating: 4.8, verified: true }, price: '₹1,85,000', deliveryDays: 7, moq: 100, note: 'Price includes 2-year warranty' },
            { supplier: { name: 'LED World Pvt Ltd', rating: 4.5, verified: true }, price: '₹1,92,000', deliveryDays: 5, moq: 50, note: 'Express delivery available' },
          ],
        },
        {
          id: 'RFQ-2024-088',
          title: 'Steel Sheets & Metal Components',
          status: 'active',
          createdAt: '5 days ago',
          expiresAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
          products: [
            { name: 'Steel Sheet 2mm', quantity: 500, unit: 'kg' },
          ],
          quotesCount: 12,
          viewsCount: 78,
          budget: '₹50K',
          deliveryLocation: 'Pune, Maharashtra',
          deliveryDate: 'Dec 15, 2024',
          quotes: [
            { supplier: { name: 'MetalCraft Supplies', rating: 4.9, verified: true }, price: '₹42,500', deliveryDays: 3, moq: 200, note: 'Grade 304 stainless steel' },
          ],
        },
        {
          id: 'RFQ-2024-087',
          title: 'Safety Equipment Bundle',
          status: 'awarded',
          createdAt: '1 week ago',
          expiresAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          products: [
            { name: 'Safety Helmets', quantity: 100, unit: 'pieces' },
            { name: 'Safety Vests', quantity: 100, unit: 'pieces' },
            { name: 'Safety Gloves', quantity: 200, unit: 'pairs' },
          ],
          quotesCount: 15,
          viewsCount: 120,
          budget: '₹80K',
          deliveryLocation: 'Delhi',
          deliveryDate: 'Dec 10, 2024',
          quotes: [],
        },
        {
          id: 'RFQ-2024-086',
          title: 'Packaging Materials',
          status: 'closed',
          createdAt: '2 weeks ago',
          expiresAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          products: [
            { name: 'Corrugated Boxes', quantity: 1000, unit: 'pieces' },
          ],
          quotesCount: 6,
          viewsCount: 34,
          budget: '₹30K',
          deliveryLocation: 'Chennai',
          deliveryDate: 'Dec 1, 2024',
          quotes: [],
        },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const tabs = [
    { key: 'all', label: 'All RFQs', count: rfqs.length },
    { key: 'active', label: 'Active', count: rfqs.filter(r => r.status === 'active').length },
    { key: 'awarded', label: 'Awarded', count: rfqs.filter(r => r.status === 'awarded').length },
    { key: 'closed', label: 'Closed', count: rfqs.filter(r => r.status === 'closed').length },
  ];

  const filteredRfqs = rfqs.filter(r => {
    if (activeTab !== 'all' && r.status !== activeTab) return false;
    if (searchQuery && !r.title.toLowerCase().includes(searchQuery.toLowerCase()) && !r.id.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="flex gap-2 mb-6">{[1,2,3,4].map(i => <Skeleton key={i} className="h-10 w-24 rounded-xl" />)}</div>
          <div className="space-y-4">{[1,2,3].map(i => <Skeleton key={i} className="h-64 rounded-2xl" />)}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Link href="/buyer/dashboard" className="hover:text-blue-600">Dashboard</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">RFQs</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <FileText className="w-8 h-8 text-purple-500" />
                  My RFQs
                </h1>
                <p className="text-gray-500 mt-1">Manage your quotation requests and compare supplier quotes</p>
              </div>
              <Link href="/rfq/create" className="flex items-center gap-2 px-5 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-medium shadow-lg shadow-purple-500/25">
                <Plus className="w-5 h-5" /> Create New RFQ
              </Link>
            </div>
          </motion.div>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search RFQs..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {tabs.map(tab => (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${activeTab === tab.key ? 'bg-purple-600 text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
                  {tab.label}
                  <span className={`px-2 py-0.5 rounded-full text-xs ${activeTab === tab.key ? 'bg-white/20' : 'bg-gray-100'}`}>{tab.count}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* RFQ List */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-4">
            {filteredRfqs.length > 0 ? (
              filteredRfqs.map((rfq, i) => (
                <RFQCard key={rfq.id} rfq={rfq} onViewDetails={() => toast.success(`View ${rfq.id}`)} />
              ))
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No RFQs found</h3>
                <p className="text-gray-500 mb-4">Create your first RFQ to start receiving quotes from suppliers</p>
                <Link href="/rfq/create" className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700">
                  <Plus className="w-4 h-4" /> Create RFQ
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
