'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  User, Mail, Phone, Building, MapPin, Camera, Save, ChevronRight, Shield,
  Bell, CreditCard, Lock, Eye, EyeOff, FileText, Award, Globe, Briefcase, Loader2,
} from 'lucide-react';
import toast from 'react-hot-toast';

const Tab = ({ active, onClick, icon: Icon, label }: any) => (
  <button onClick={onClick} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left w-full transition-all ${active ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
    <Icon className="w-5 h-5" />{label}
  </button>
);

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Rajesh Kumar', email: 'rajesh@techcorp.com', phone: '+91 98765 43210',
    company: 'TechCorp Industries Pvt Ltd', gst: '27AADCT1234F1ZT', designation: 'Procurement Manager',
    website: 'www.techcorp.in', address: '123 Industrial Area, Andheri East', city: 'Mumbai',
    state: 'Maharashtra', pincode: '400069', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
  });
  const [notifications, setNotifications] = useState({ orderUpdates: true, rfqAlerts: true, priceDrops: true, newsletter: false, smsAlerts: true, whatsapp: true });
  const tabs = [{ id: 'profile', icon: User, label: 'Profile' }, { id: 'business', icon: Building, label: 'Business Info' }, { id: 'security', icon: Shield, label: 'Security' }, { id: 'notifications', icon: Bell, label: 'Notifications' }, { id: 'billing', icon: CreditCard, label: 'Billing' }];
  const handleSave = async () => { setIsLoading(true); await new Promise(r => setTimeout(r, 1500)); setIsLoading(false); toast.success('Profile updated!'); };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/buyer/dashboard" className="hover:text-blue-600">Dashboard</Link><ChevronRight className="w-4 h-4" /><span className="text-gray-900 font-medium">Settings</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 p-4 sticky top-6">
              <div className="text-center mb-6 pb-6 border-b">
                <div className="relative w-20 h-20 mx-auto mb-3">
                  <Image src={profile.avatar} alt="Profile" fill className="rounded-full object-cover" />
                  <button className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full"><Camera className="w-3.5 h-3.5" /></button>
                </div>
                <h3 className="font-semibold text-gray-900">{profile.fullName}</h3>
                <p className="text-sm text-gray-500">{profile.designation}</p>
                <div className="flex items-center justify-center gap-1 mt-2"><Award className="w-4 h-4 text-amber-500" /><span className="text-xs">Verified Buyer</span></div>
              </div>
              <nav className="space-y-1">{tabs.map(t => <Tab key={t.id} active={activeTab === t.id} onClick={() => setActiveTab(t.id)} icon={t.icon} label={t.label} />)}</nav>
            </div>
          </div>
          <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 p-6">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><User className="w-5 h-5 text-blue-500" /> Personal Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[{ l: 'Full Name', v: 'fullName', i: User }, { l: 'Email', v: 'email', i: Mail }, { l: 'Phone', v: 'phone', i: Phone }, { l: 'Designation', v: 'designation', i: Briefcase }].map(f => (
                    <div key={f.v}><label className="block text-sm font-medium text-gray-700 mb-2">{f.l}</label><div className="relative"><f.i className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input type="text" value={profile[f.v as keyof typeof profile]} onChange={e => setProfile({ ...profile, [f.v]: e.target.value })} className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500" /></div></div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'business' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><Building className="w-5 h-5 text-blue-500" /> Business Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label><input type="text" value={profile.company} onChange={e => setProfile({ ...profile, company: e.target.value })} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">GST Number</label><input type="text" value={profile.gst} onChange={e => setProfile({ ...profile, gst: e.target.value })} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-sm font-medium text-gray-700 mb-2">Website</label><input type="text" value={profile.website} onChange={e => setProfile({ ...profile, website: e.target.value })} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500" /></div>
                </div>
              </div>
            )}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><Shield className="w-5 h-5 text-blue-500" /> Security</h2>
                <div><label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label><div className="relative"><Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl" /><button onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2">{showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}</button></div></div>
                <div className="p-4 bg-blue-50 rounded-xl"><h4 className="font-medium text-blue-900 mb-2">Two-Factor Authentication</h4><p className="text-sm text-blue-700 mb-3">Add extra security</p><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Enable 2FA</button></div>
              </div>
            )}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><Bell className="w-5 h-5 text-blue-500" /> Notifications</h2>
                {[{ k: 'orderUpdates', l: 'Order Updates' }, { k: 'rfqAlerts', l: 'RFQ Alerts' }, { k: 'priceDrops', l: 'Price Drops' }, { k: 'smsAlerts', l: 'SMS Alerts' }].map(n => (
                  <div key={n.k} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <p className="font-medium text-gray-900">{n.l}</p>
                    <label className="relative inline-flex cursor-pointer"><input type="checkbox" checked={notifications[n.k as keyof typeof notifications]} onChange={() => setNotifications({ ...notifications, [n.k]: !notifications[n.k as keyof typeof notifications] })} className="sr-only peer" /><div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div></label>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'billing' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><CreditCard className="w-5 h-5 text-blue-500" /> Billing</h2>
                <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-white"><p className="text-sm opacity-80">Current Plan</p><h3 className="text-2xl font-bold">Business Pro</h3></div>
              </div>
            )}
            <div className="flex justify-end mt-8 pt-6 border-t">
              <button onClick={handleSave} disabled={isLoading} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium flex items-center gap-2 disabled:opacity-50">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}{isLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
