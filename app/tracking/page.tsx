'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Truck, ChevronRight, Search, Package, MapPin, Calendar, Clock, CheckCircle, Circle, Phone, ExternalLink, Copy, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const TrackingStep = ({ title, desc, time, location, isComplete, isCurrent, isLast }: any) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center">
      <div className={`w-4 h-4 rounded-full ${isComplete ? 'bg-green-500' : isCurrent ? 'bg-blue-500 ring-4 ring-blue-100' : 'bg-gray-200'}`} />
      {!isLast && <div className={`w-0.5 flex-1 min-h-[60px] ${isComplete ? 'bg-green-200' : 'bg-gray-200'}`} />}
    </div>
    <div className="pb-6">
      <p className={`font-medium ${isComplete || isCurrent ? 'text-gray-900' : 'text-gray-400'}`}>{title}</p>
      <p className="text-sm text-gray-500">{desc}</p>
      {location && <p className="text-xs text-gray-400 flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" /> {location}</p>}
      {time && <p className="text-xs text-gray-400 mt-1">{time}</p>}
    </div>
  </div>
);

export default function ShipmentTrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isTracking, setIsTracking] = useState(true);

  const shipment = {
    tracking: 'BD123456789IN', carrier: 'BlueDart', service: 'Express', status: 'In Transit',
    origin: 'Mumbai, MH', destination: 'Delhi, DL', eta: 'Dec 8, 2024',
    order: { id: 'ORD-2024-1256', items: 2, value: '₹1,18,000' },
    timeline: [
      { title: 'Order Placed', desc: 'Order confirmed and payment received', time: 'Dec 4, 2024, 10:30 AM', location: '', isComplete: true },
      { title: 'Picked Up', desc: 'Package picked up by courier', time: 'Dec 4, 2024, 4:00 PM', location: 'Mumbai, MH', isComplete: true },
      { title: 'In Transit', desc: 'Package is on the way', time: 'Dec 5, 2024, 8:00 AM', location: 'Nagpur Hub', isComplete: true, isCurrent: true },
      { title: 'Out for Delivery', desc: 'Package out for delivery', time: '', location: '', isComplete: false },
      { title: 'Delivered', desc: 'Package delivered', time: '', location: '', isComplete: false },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3"><Truck className="w-8 h-8 text-indigo-500" /> Track Shipment</h1>
        </motion.div>

        {/* Search */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6 mb-6">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" value={trackingNumber} onChange={e => setTrackingNumber(e.target.value)} placeholder="Enter tracking number..." className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500" />
            </div>
            <button onClick={() => setIsTracking(true)} className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 flex items-center gap-2">
              <Search className="w-4 h-4" /> Track
            </button>
          </div>
        </motion.div>

        {isTracking && (
          <>
            {/* Status Card */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-indigo-200 text-sm mb-1">Tracking Number</p>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-bold font-mono">{shipment.tracking}</p>
                    <button onClick={() => { navigator.clipboard.writeText(shipment.tracking); toast.success('Copied!'); }} className="p-1 hover:bg-white/20 rounded"><Copy className="w-4 h-4" /></button>
                  </div>
                  <p className="text-indigo-200 mt-2">{shipment.carrier} • {shipment.service}</p>
                </div>
                <div className="text-right">
                  <span className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium">{shipment.status}</span>
                  <p className="text-indigo-200 text-sm mt-2">ETA: {shipment.eta}</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-white/20 flex items-center justify-between">
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {shipment.origin}</div>
                <div className="flex-1 mx-4 border-t border-dashed border-white/30 relative">
                  <Truck className="w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600" />
                </div>
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {shipment.destination}</div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Timeline */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 bg-white rounded-2xl border p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Tracking History</h2>
                  <button className="p-2 hover:bg-gray-100 rounded-lg"><RefreshCw className="w-4 h-4 text-gray-500" /></button>
                </div>
                {shipment.timeline.map((step, i) => <TrackingStep key={i} {...step} isLast={i === shipment.timeline.length - 1} />)}
              </motion.div>

              {/* Order Info */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="bg-white rounded-2xl border p-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Order Details</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between"><span className="text-gray-500">Order ID</span><Link href={`/orders/${shipment.order.id}`} className="text-blue-600 font-medium">{shipment.order.id}</Link></div>
                    <div className="flex justify-between"><span className="text-gray-500">Items</span><span className="font-medium">{shipment.order.items} items</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Value</span><span className="font-medium">{shipment.order.value}</span></div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border p-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Carrier Contact</h2>
                  <div className="space-y-3">
                    <p className="font-medium text-gray-900">{shipment.carrier}</p>
                    <a href="tel:1800-123-4567" className="flex items-center gap-2 text-blue-600"><Phone className="w-4 h-4" /> 1800-123-4567</a>
                    <a href="#" className="flex items-center gap-2 text-blue-600"><ExternalLink className="w-4 h-4" /> Track on carrier site</a>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
