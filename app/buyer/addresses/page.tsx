'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Plus, Edit2, Trash2, Check, X, Home, Building, ChevronRight, Star,
  Phone, Mail, Globe, Navigation, Search, MoreHorizontal, Copy, AlertCircle,
} from 'lucide-react';
import { useAppSelector } from '@/lib/redux';
import toast from 'react-hot-toast';

// Skeleton Component
const Skeleton = ({ className = '' }: { className?: string }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-pulse ${className}`} />
);

// Address type badge
const AddressTypeBadge = ({ type }: { type: 'shipping' | 'billing' | 'both' }) => {
  const config = {
    shipping: { bg: 'bg-blue-50', text: 'text-blue-700', label: 'Shipping' },
    billing: { bg: 'bg-purple-50', text: 'text-purple-700', label: 'Billing' },
    both: { bg: 'bg-green-50', text: 'text-green-700', label: 'Shipping & Billing' },
  };
  const { bg, text, label } = config[type];
  return <span className={`px-2 py-1 ${bg} ${text} rounded-full text-xs font-medium`}>{label}</span>;
};

// Address Card Component
const AddressCard = ({
  address,
  isDefault,
  onEdit,
  onDelete,
  onSetDefault,
}: {
  address: any;
  isDefault: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onSetDefault: () => void;
}) => {
  const [showMenu, setShowMenu] = useState(false);
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className={`relative bg-white rounded-2xl border-2 p-6 transition-all duration-300 ${
        isDefault ? 'border-blue-500 shadow-lg shadow-blue-500/10' : 'border-gray-100 hover:border-gray-200 hover:shadow-md'
      }`}
    >
      {/* Default Badge */}
      {isDefault && (
        <div className="absolute -top-3 left-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold shadow-lg">
            <Star className="w-3 h-3 fill-current" />
            Default
          </span>
        </div>
      )}
      
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl ${address.type === 'home' ? 'bg-amber-50' : 'bg-blue-50'}`}>
            {address.type === 'home' ? (
              <Home className={`w-5 h-5 ${address.type === 'home' ? 'text-amber-600' : 'text-blue-600'}`} />
            ) : (
              <Building className="w-5 h-5 text-blue-600" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{address.label}</h3>
            <AddressTypeBadge type={address.addressType} />
          </div>
        </div>
        
        {/* Actions Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <MoreHorizontal className="w-5 h-5 text-gray-500" />
          </button>
          
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-20"
              >
                <button
                  onClick={() => { onEdit(); setShowMenu(false); }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Address
                </button>
                {!isDefault && (
                  <button
                    onClick={() => { onSetDefault(); setShowMenu(false); }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Star className="w-4 h-4" />
                    Set as Default
                  </button>
                )}
                <button
                  onClick={() => { 
                    navigator.clipboard.writeText(`${address.line1}, ${address.line2 || ''}, ${address.city}, ${address.state} - ${address.pincode}`);
                    toast.success('Address copied!');
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Copy Address
                </button>
                <hr className="my-2 border-gray-100" />
                <button
                  onClick={() => { onDelete(); setShowMenu(false); }}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Address Details */}
      <div className="space-y-2 text-sm text-gray-600 mb-4">
        <p className="font-medium text-gray-900">{address.name}</p>
        <p>{address.line1}</p>
        {address.line2 && <p>{address.line2}</p>}
        <p>{address.city}, {address.state} - <span className="font-mono">{address.pincode}</span></p>
        <p>{address.country}</p>
      </div>
      
      {/* Contact Info */}
      <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Phone className="w-4 h-4" />
          <span>{address.phone}</span>
        </div>
        {address.email && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Mail className="w-4 h-4" />
            <span>{address.email}</span>
          </div>
        )}
      </div>
      
      {/* GST Info (for billing) */}
      {address.addressType !== 'shipping' && address.gstNumber && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500 mb-1">GST Number</p>
          <p className="font-mono text-sm text-gray-900">{address.gstNumber}</p>
        </div>
      )}
    </motion.div>
  );
};

// Add/Edit Address Modal
const AddressModal = ({
  isOpen,
  onClose,
  address,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  address?: any;
  onSave: (data: any) => void;
}) => {
  const [formData, setFormData] = useState({
    label: '',
    type: 'business',
    addressType: 'both',
    name: '',
    phone: '',
    email: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    gstNumber: '',
    isDefault: false,
  });
  
  useEffect(() => {
    if (address) {
      setFormData(address);
    } else {
      setFormData({
        label: '',
        type: 'business',
        addressType: 'both',
        name: '',
        phone: '',
        email: '',
        line1: '',
        line2: '',
        city: '',
        state: '',
        pincode: '',
        country: 'India',
        gstNumber: '',
        isDefault: false,
      });
    }
  }, [address, isOpen]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu and Kashmir', 'Ladakh',
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {address ? 'Edit Address' : 'Add New Address'}
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>
          
          {/* Modal Body */}
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
            <div className="space-y-6">
              {/* Address Label & Type */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address Label *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Head Office, Warehouse"
                    value={formData.label}
                    onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location Type</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: 'business' })}
                      className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                        formData.type === 'business' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Building className="w-4 h-4" />
                      Business
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: 'home' })}
                      className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                        formData.type === 'home' ? 'border-amber-500 bg-amber-50 text-amber-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Home className="w-4 h-4" />
                      Home
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Address Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Use for</label>
                <div className="flex gap-2">
                  {['shipping', 'billing', 'both'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, addressType: type as any })}
                      className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                        formData.addressType === type ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {type === 'both' ? 'Both' : type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Contact Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email (Optional)</label>
                <input
                  type="email"
                  placeholder="email@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              {/* Address Lines */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 1 *</label>
                <input
                  type="text"
                  required
                  placeholder="Building name, Street address"
                  value={formData.line1}
                  onChange={(e) => setFormData({ ...formData, line1: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 2</label>
                <input
                  type="text"
                  placeholder="Area, Landmark (Optional)"
                  value={formData.line2}
                  onChange={(e) => setFormData({ ...formData, line2: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              {/* City, State, Pincode */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                  <select
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">Select State</option>
                    {indianStates.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pincode *</label>
                  <input
                    type="text"
                    required
                    placeholder="400001"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                  />
                </div>
              </div>
              
              {/* GST Number (for billing) */}
              {formData.addressType !== 'shipping' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">GST Number (Optional)</label>
                  <input
                    type="text"
                    placeholder="22AAAAA0000A1Z5"
                    maxLength={15}
                    value={formData.gstNumber}
                    onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value.toUpperCase() })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono uppercase"
                  />
                  <p className="text-xs text-gray-500 mt-1">Required for GST invoices</p>
                </div>
              )}
              
              {/* Set as Default */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isDefault}
                  onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Set as default address</span>
              </label>
            </div>
          </form>
          
          {/* Modal Footer */}
          <div className="p-6 border-t border-gray-100 bg-gray-50 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-gray-700 font-medium hover:bg-gray-200 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              {address ? 'Update Address' : 'Save Address'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default function AddressManagementPage() {
  const user = useAppSelector((state) => state.auth.user);
  
  const [isLoading, setIsLoading] = useState(true);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'shipping' | 'billing'>('all');

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setAddresses([
        { id: '1', label: 'Head Office', type: 'business', addressType: 'both', name: 'Vikram Sharma', phone: '+91 98765 43210', email: 'vikram@company.com', line1: '456 Business Tower, MG Road', line2: 'Near Central Mall', city: 'Mumbai', state: 'Maharashtra', pincode: '400001', country: 'India', gstNumber: '27AADCB2230M1ZT', isDefault: true },
        { id: '2', label: 'Warehouse A', type: 'business', addressType: 'shipping', name: 'Warehouse Manager', phone: '+91 98765 43211', email: '', line1: '123 Industrial Area, Phase 2', line2: 'Sector 18', city: 'Navi Mumbai', state: 'Maharashtra', pincode: '400705', country: 'India', gstNumber: '', isDefault: false },
        { id: '3', label: 'Branch Office', type: 'business', addressType: 'billing', name: 'Finance Dept', phone: '+91 98765 43212', email: 'finance@company.com', line1: '789 Tech Park, HITEC City', line2: '', city: 'Hyderabad', state: 'Telangana', pincode: '500081', country: 'India', gstNumber: '36AADCB2230M1ZT', isDefault: false },
      ]);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSaveAddress = (data: any) => {
    if (editingAddress) {
      setAddresses(addresses.map(a => a.id === editingAddress.id ? { ...data, id: a.id } : a));
      toast.success('Address updated successfully!');
    } else {
      setAddresses([...addresses, { ...data, id: Date.now().toString() }]);
      toast.success('Address added successfully!');
    }
    setIsModalOpen(false);
    setEditingAddress(null);
  };

  const handleDeleteAddress = (id: string) => {
    if (addresses.find(a => a.id === id)?.isDefault) {
      toast.error('Cannot delete default address');
      return;
    }
    setAddresses(addresses.filter(a => a.id !== id));
    toast.success('Address deleted');
  };

  const handleSetDefault = (id: string) => {
    setAddresses(addresses.map(a => ({ ...a, isDefault: a.id === id })));
    toast.success('Default address updated');
  };

  const filteredAddresses = addresses.filter(a => {
    if (filterType !== 'all' && a.addressType !== filterType && a.addressType !== 'both') return false;
    if (searchQuery && !a.label.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !a.city.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
        <div className="max-w-5xl mx-auto">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-64 rounded-2xl" />)}
          </div>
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
              <Link href="/buyer/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Addresses</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <MapPin className="w-8 h-8 text-blue-500" />
                  My Addresses
                </h1>
                <p className="text-gray-500 mt-1">Manage your shipping and billing addresses</p>
              </div>
              <button
                onClick={() => { setEditingAddress(null); setIsModalOpen(true); }}
                className="flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-lg shadow-blue-500/25"
              >
                <Plus className="w-5 h-5" />
                Add New Address
              </button>
            </div>
          </motion.div>

          {/* Search & Filters */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search addresses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-2">
                {(['all', 'shipping', 'billing'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      filterType === type ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Addresses Grid */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            {filteredAddresses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredAddresses.map((address, index) => (
                  <motion.div key={address.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index }}>
                    <AddressCard
                      address={address}
                      isDefault={address.isDefault}
                      onEdit={() => { setEditingAddress(address); setIsModalOpen(true); }}
                      onDelete={() => handleDeleteAddress(address.id)}
                      onSetDefault={() => handleSetDefault(address.id)}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No addresses found</h3>
                <p className="text-gray-500 mb-4">Add your first address to get started</p>
                <button
                  onClick={() => { setEditingAddress(null); setIsModalOpen(true); }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Address
                </button>
              </div>
            )}
          </motion.div>

          {/* Info Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8">
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
              <div className="flex gap-4">
                <div className="p-3 bg-blue-100 rounded-xl h-fit">
                  <AlertCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">Address Tips</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Add GST number for billing addresses to receive GST-compliant invoices</li>
                    <li>• Set a default address for faster checkout</li>
                    <li>• Keep your phone number updated for delivery notifications</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AddressModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingAddress(null); }}
        address={editingAddress}
        onSave={handleSaveAddress}
      />
    </div>
  );
}
