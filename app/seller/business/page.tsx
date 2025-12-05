'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Building, ChevronRight, MapPin, Phone, Mail, Globe, FileText, Shield, Star, Package, Users, Calendar, Edit2, Camera, Upload, CheckCircle, Award, TrendingUp, Save, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BusinessProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const business = {
    name: 'BrightTech Industries Pvt Ltd', logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200',
    tagline: 'Leading manufacturer of industrial LED lighting solutions',
    type: 'Manufacturer', established: '2015', employees: '50-100', turnover: '₹10-25 Cr',
    gst: '27AADCT1234F1ZT', pan: 'AADCT1234F', cin: 'U31909MH2015PTC123456',
    address: '123 Industrial Area, Andheri East', city: 'Mumbai', state: 'Maharashtra', pincode: '400069', country: 'India',
    phone: '+91 22 1234 5678', mobile: '+91 98765 43210', email: 'info@brighttech.com', website: 'www.brighttech.com',
    about: 'BrightTech Industries is a leading manufacturer and supplier of industrial LED lighting solutions. With over 8 years of experience, we serve customers across India and internationally.',
    stats: { products: 156, orders: 2345, rating: 4.8, reviews: 567 },
    certifications: ['ISO 9001:2015', 'BIS Certified', 'CE Marked'],
    verified: true,
  };

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsLoading(false);
    setIsEditing(false);
    toast.success('Profile updated!');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/seller" className="hover:text-blue-600">Dashboard</Link><ChevronRight className="w-4 h-4" /><span className="text-gray-900 font-medium">Business Profile</span>
          </div>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Business Profile</h1>
            <button onClick={() => isEditing ? handleSave() : setIsEditing(true)} disabled={isLoading} className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 flex items-center gap-2">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
              {isLoading ? 'Saving...' : isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
          </div>
        </motion.div>

        {/* Header Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border overflow-hidden mb-6">
          <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
            {isEditing && <button className="absolute bottom-4 right-4 px-3 py-1.5 bg-white/20 backdrop-blur text-white rounded-lg text-sm flex items-center gap-1"><Camera className="w-4 h-4" /> Change Cover</button>}
          </div>
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row gap-6 -mt-12">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-white border-4 border-white shadow-lg overflow-hidden relative">
                  <Image src={business.logo} alt="Logo" fill className="object-cover" />
                </div>
                {isEditing && <button className="absolute -bottom-1 -right-1 p-1.5 bg-blue-600 text-white rounded-full"><Camera className="w-3 h-3" /></button>}
              </div>
              <div className="flex-1 pt-4 md:pt-8">
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-2xl font-bold text-gray-900">{business.name}</h2>
                  {business.verified && <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full flex items-center gap-1"><Shield className="w-3 h-3" /> Verified</span>}
                </div>
                <p className="text-gray-500">{business.tagline}</p>
                <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><Building className="w-4 h-4" /> {business.type}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Est. {business.established}</span>
                  <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {business.employees} employees</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { l: 'Products', v: business.stats.products, i: Package, c: 'blue' },
            { l: 'Orders', v: business.stats.orders.toLocaleString(), i: TrendingUp, c: 'green' },
            { l: 'Rating', v: business.stats.rating, i: Star, c: 'amber' },
            { l: 'Reviews', v: business.stats.reviews, i: Users, c: 'purple' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-xl border p-4 flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-${s.c}-50`}><s.i className={`w-5 h-5 text-${s.c}-600`} /></div>
              <div><p className="text-2xl font-bold text-gray-900">{s.v}</p><p className="text-xs text-gray-500">{s.l}</p></div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">About</h3>
              {isEditing ? <textarea rows={4} defaultValue={business.about} className="w-full px-4 py-3 border rounded-xl resize-none" /> : <p className="text-gray-600">{business.about}</p>}
            </motion.div>

            {/* Contact */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { l: 'Phone', v: business.phone, i: Phone },
                  { l: 'Mobile', v: business.mobile, i: Phone },
                  { l: 'Email', v: business.email, i: Mail },
                  { l: 'Website', v: business.website, i: Globe },
                ].map((c, i) => (
                  <div key={i}>
                    <label className="text-sm text-gray-500 mb-1 block">{c.l}</label>
                    {isEditing ? <input type="text" defaultValue={c.v} className="w-full px-4 py-2 border rounded-xl" /> : <p className="font-medium text-gray-900 flex items-center gap-2"><c.i className="w-4 h-4 text-gray-400" /> {c.v}</p>}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Address */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Address</h3>
              {isEditing ? (
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2"><input type="text" defaultValue={business.address} className="w-full px-4 py-2 border rounded-xl" placeholder="Address" /></div>
                  <input type="text" defaultValue={business.city} className="px-4 py-2 border rounded-xl" placeholder="City" />
                  <input type="text" defaultValue={business.state} className="px-4 py-2 border rounded-xl" placeholder="State" />
                  <input type="text" defaultValue={business.pincode} className="px-4 py-2 border rounded-xl" placeholder="Pincode" />
                  <input type="text" defaultValue={business.country} className="px-4 py-2 border rounded-xl" placeholder="Country" />
                </div>
              ) : (
                <p className="text-gray-600 flex items-start gap-2"><MapPin className="w-4 h-4 mt-1 text-gray-400" /> {business.address}, {business.city}, {business.state} - {business.pincode}, {business.country}</p>
              )}
            </motion.div>
          </div>

          <div className="space-y-6">
            {/* Legal */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Legal Details</h3>
              <div className="space-y-3">
                <div><p className="text-xs text-gray-500">GSTIN</p><p className="font-mono font-medium">{business.gst}</p></div>
                <div><p className="text-xs text-gray-500">PAN</p><p className="font-mono font-medium">{business.pan}</p></div>
                <div><p className="text-xs text-gray-500">CIN</p><p className="font-mono font-medium text-sm">{business.cin}</p></div>
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Award className="w-5 h-5 text-amber-500" /> Certifications</h3>
              <div className="space-y-2">
                {business.certifications.map((cert, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 bg-green-50 rounded-xl">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-700">{cert}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
