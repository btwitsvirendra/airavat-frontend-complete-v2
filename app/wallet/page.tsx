'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wallet, ArrowUpRight, ArrowDownLeft, Plus, Download, Upload, ChevronRight,
  CreditCard, Building, Clock, CheckCircle, XCircle, Filter, Search, Calendar,
  Eye, EyeOff, Copy, ExternalLink, RefreshCw, TrendingUp, TrendingDown,
  AlertCircle, Info, ArrowRight, ChevronDown, Banknote, Smartphone,
} from 'lucide-react';
import toast from 'react-hot-toast';

// Skeleton
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-pulse ${className}`} />
);

// Transaction Status Badge
const TransactionStatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { bg: string; text: string; icon: any }> = {
    completed: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle },
    pending: { bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
    failed: { bg: 'bg-red-50', text: 'text-red-700', icon: XCircle },
    processing: { bg: 'bg-blue-50', text: 'text-blue-700', icon: RefreshCw },
  };
  const { bg, text, icon: Icon } = config[status] || config.pending;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${bg} ${text}`}>
      <Icon className="w-3 h-3" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// Transaction Item
const TransactionItem = ({ transaction }: { transaction: any }) => {
  const isCredit = transaction.type === 'credit';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
    >
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl ${isCredit ? 'bg-green-50' : 'bg-red-50'}`}>
          {isCredit ? (
            <ArrowDownLeft className="w-5 h-5 text-green-600" />
          ) : (
            <ArrowUpRight className="w-5 h-5 text-red-600" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-medium text-gray-900">{transaction.description}</p>
              <p className="text-sm text-gray-500">{transaction.reference}</p>
            </div>
            <div className="text-right">
              <p className={`font-bold ${isCredit ? 'text-green-600' : 'text-gray-900'}`}>
                {isCredit ? '+' : '-'}{transaction.amount}
              </p>
              <p className="text-xs text-gray-400">{transaction.date}</p>
            </div>
          </div>
          <div className="flex items-center justify-between mt-2">
            <TransactionStatusBadge status={transaction.status} />
            <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View Details <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Add Money Modal
const AddMoneyModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('upi');

  const quickAmounts = [1000, 5000, 10000, 25000, 50000];

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Add Money to Wallet</h2>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Enter Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl">₹</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="w-full pl-10 pr-4 py-4 text-2xl font-bold border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {quickAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt.toString())}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                >
                  ₹{amt.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
            <div className="space-y-2">
              {[
                { id: 'upi', icon: Smartphone, label: 'UPI', desc: 'Google Pay, PhonePe, Paytm' },
                { id: 'bank', icon: Building, label: 'Bank Transfer', desc: 'NEFT / RTGS / IMPS' },
                { id: 'card', icon: CreditCard, label: 'Debit/Credit Card', desc: 'Visa, Mastercard, RuPay' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setMethod(opt.id)}
                  className={`w-full p-4 rounded-xl border-2 text-left flex items-center gap-4 transition-all ${
                    method === opt.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${method === opt.id ? 'bg-blue-100' : 'bg-gray-100'}`}>
                    <opt.icon className={`w-5 h-5 ${method === opt.id ? 'text-blue-600' : 'text-gray-600'}`} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{opt.label}</p>
                    <p className="text-xs text-gray-500">{opt.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="p-6 bg-gray-50 flex gap-3">
          <button onClick={onClose} className="flex-1 px-4 py-3 text-gray-700 font-medium hover:bg-gray-200 rounded-xl transition-colors">
            Cancel
          </button>
          <button
            onClick={() => { toast.success('Payment initiated!'); onClose(); }}
            disabled={!amount}
            className="flex-1 px-4 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            Add ₹{amount || '0'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function WalletPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [showBalance, setShowBalance] = useState(true);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [transactions, setTransactions] = useState<any[]>([]);

  const walletBalance = 156780;
  const holdBalance = 25000;

  useEffect(() => {
    setTimeout(() => {
      setTransactions([
        { id: '1', type: 'credit', description: 'Payment from TechCorp Industries', reference: 'ORD-2024-1256', amount: '₹1,18,000', date: 'Today, 2:30 PM', status: 'completed' },
        { id: '2', type: 'debit', description: 'Withdrawal to Bank Account', reference: 'WTH-2024-089', amount: '₹50,000', date: 'Today, 10:15 AM', status: 'processing' },
        { id: '3', type: 'credit', description: 'Payment from BuildWell Construction', reference: 'ORD-2024-1255', amount: '₹35,900', date: 'Yesterday', status: 'completed' },
        { id: '4', type: 'debit', description: 'Supplier Payment - MetalCraft', reference: 'PAY-2024-456', amount: '₹75,000', date: 'Yesterday', status: 'completed' },
        { id: '5', type: 'credit', description: 'Refund - Cancelled Order', reference: 'REF-2024-023', amount: '₹12,500', date: 'Dec 2, 2024', status: 'completed' },
        { id: '6', type: 'credit', description: 'Payment from Global Traders', reference: 'ORD-2024-1250', amount: '₹2,06,500', date: 'Dec 1, 2024', status: 'completed' },
        { id: '7', type: 'debit', description: 'Withdrawal to Bank Account', reference: 'WTH-2024-088', amount: '₹1,00,000', date: 'Nov 30, 2024', status: 'completed' },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const filteredTransactions = transactions.filter(t => {
    if (activeFilter === 'all') return true;
    return t.type === activeFilter;
  });

  const totalCredits = transactions.filter(t => t.type === 'credit' && t.status === 'completed').reduce((sum, t) => sum + parseInt(t.amount.replace(/[₹,]/g, '')), 0);
  const totalDebits = transactions.filter(t => t.type === 'debit' && t.status === 'completed').reduce((sum, t) => sum + parseInt(t.amount.replace(/[₹,]/g, '')), 0);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-10 w-48 mb-8" />
          <Skeleton className="h-48 rounded-2xl mb-6" />
          <div className="grid grid-cols-2 gap-4 mb-6">{[1,2].map(i => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Link href="/buyer/dashboard" className="hover:text-blue-600">Dashboard</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Wallet</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Wallet className="w-8 h-8 text-green-500" />
              My Wallet
            </h1>
          </motion.div>

          {/* Balance Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-green-600 via-green-500 to-emerald-600 rounded-3xl p-6 mb-6 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-white/80 text-sm mb-1">Available Balance</p>
                  <div className="flex items-center gap-3">
                    <h2 className="text-4xl font-bold">
                      {showBalance ? `₹${walletBalance.toLocaleString()}` : '₹••••••'}
                    </h2>
                    <button onClick={() => setShowBalance(!showBalance)} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                      {showBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white/80 text-sm mb-1">On Hold</p>
                  <p className="text-2xl font-bold">{showBalance ? `₹${holdBalance.toLocaleString()}` : '₹••••'}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddMoney(true)}
                  className="flex-1 px-6 py-3 bg-white text-green-600 rounded-xl font-semibold hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" /> Add Money
                </button>
                <button className="flex-1 px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-colors flex items-center justify-center gap-2">
                  <Upload className="w-5 h-5" /> Withdraw
                </button>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-50 rounded-xl">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Credits (This Month)</p>
                  <p className="text-xl font-bold text-gray-900">₹{totalCredits.toLocaleString()}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-50 rounded-xl">
                  <TrendingDown className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Debits (This Month)</p>
                  <p className="text-xl font-bold text-gray-900">₹{totalDebits.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Transactions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">Transaction History</h2>
                <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg flex items-center gap-1">
                  <Download className="w-4 h-4" /> Export
                </button>
              </div>
              <div className="flex gap-2 mt-4">
                {['all', 'credit', 'debit'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeFilter === filter ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {filter === 'all' ? 'All' : filter === 'credit' ? 'Credits' : 'Debits'}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-[500px] overflow-y-auto">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((transaction, i) => (
                  <TransactionItem key={transaction.id} transaction={transaction} />
                ))
              ) : (
                <div className="p-12 text-center">
                  <Wallet className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No transactions</h3>
                  <p className="text-gray-500">Your transaction history will appear here</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Add Money Modal */}
      <AnimatePresence>
        {showAddMoney && <AddMoneyModal isOpen={showAddMoney} onClose={() => setShowAddMoney(false)} />}
      </AnimatePresence>
    </div>
  );
}
