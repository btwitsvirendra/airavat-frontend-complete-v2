'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Package, ChevronRight, Truck, MapPin, Phone, Mail, Download, Printer, MessageSquare, CheckCircle, Clock, Circle, CreditCard, FileText, Copy, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const TimelineItem = ({ icon: Icon, title, desc, time, isComplete, isLast }: any) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isComplete ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
        <Icon className="w-5 h-5" />
      </div>
      {!isLast && <div className={`w-0.5 h-16 ${isComplete ? 'bg-green-200' : 'bg-gray-200'}`} />}
    </div>
    <div className="pb-8">
      <p className={`font-medium ${isComplete ? 'text-gray-900' : 'text-gray-500'}`}>{title}</p>
      <p className="text-sm text-gray-500">{desc}</p>
      {time && <p className="text-xs text-gray-400 mt-1">{time}</p>}
    </div>
  </div>
);

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const order = {
    id: 'ORD-2024-1256', status: 'processing', date: 'Dec 4, 2024', paymentStatus: 'paid',
    buyer: { name: 'TechCorp Industries Pvt Ltd', contact: 'Rajesh Kumar', phone: '+91 98765 43210', email: 'rajesh@techcorp.com' },
    shipping: { address: '123 Industrial Area, Andheri East', city: 'Mumbai', state: 'Maharashtra', pincode: '400069' },
    items: [
      { id: '1', name: 'Industrial LED Light 500W', sku: 'LED-500W-001', price: '₹750', qty: 100, total: '₹75,000', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' },
      { id: '2', name: 'LED Driver 500W', sku: 'DRV-500W-001', price: '₹350', qty: 100, total: '₹35,000', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
    ],
    subtotal: '₹1,10,000', gst: '₹19,800', shipping: '₹0', discount: '₹11,800', total: '₹1,18,000',
    tracking: 'BD123456789IN', carrier: 'BlueDart',
    timeline: [
      { icon: CheckCircle, title: 'Order Placed', desc: 'Order confirmed', time: 'Dec 4, 2024, 10:30 AM', isComplete: true },
      { icon: CreditCard, title: 'Payment Received', desc: 'Full payment received', time: 'Dec 4, 2024, 10:35 AM', isComplete: true },
      { icon: Package, title: 'Processing', desc: 'Order being prepared', time: 'Dec 4, 2024, 2:00 PM', isComplete: true },
      { icon: Truck, title: 'Shipped', desc: 'In transit', time: '', isComplete: false },
      { icon: MapPin, title: 'Delivered', desc: 'Package delivered', time: '', isComplete: false },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/buyer/orders" className="hover:text-blue-600">Orders</Link><ChevronRight className="w-4 h-4" /><span className="text-gray-900 font-medium">{order.id}</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">Order {order.id}</h1>
              <p className="text-gray-500">Placed on {order.date}</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 border rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-50"><Download className="w-4 h-4" /> Invoice</button>
              <button className="px-4 py-2 border rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-50"><MessageSquare className="w-4 h-4" /> Contact</button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Items */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Order Items</h2>
              <div className="space-y-4">
                {order.items.map(item => (
                  <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-16 h-16 rounded-lg overflow-hidden relative bg-gray-100"><Image src={item.image} alt={item.name} fill className="object-cover" /></div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500">SKU: {item.sku}</p>
                      <p className="text-sm text-gray-600">{item.price} × {item.qty}</p>
                    </div>
                    <p className="font-bold text-gray-900">{item.total}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t space-y-2">
                <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span>{order.subtotal}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">GST (18%)</span><span>{order.gst}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Shipping</span><span className="text-green-600">Free</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Discount</span><span className="text-green-600">-{order.discount}</span></div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t"><span>Total</span><span>{order.total}</span></div>
              </div>
            </motion.div>

            {/* Tracking */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Tracking</h2>
              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl mb-6">
                <Truck className="w-6 h-6 text-blue-600" />
                <div className="flex-1">
                  <p className="font-medium text-blue-900">{order.carrier}</p>
                  <p className="text-sm text-blue-700">{order.tracking}</p>
                </div>
                <button onClick={() => { navigator.clipboard.writeText(order.tracking); toast.success('Copied!'); }} className="p-2 hover:bg-blue-100 rounded-lg"><Copy className="w-4 h-4 text-blue-600" /></button>
              </div>
              {order.timeline.map((item, i) => <TimelineItem key={i} {...item} isLast={i === order.timeline.length - 1} />)}
            </motion.div>
          </div>

          <div className="space-y-6">
            {/* Status */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Status</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl"><span className="text-sm text-purple-700">Order Status</span><span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">Processing</span></div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl"><span className="text-sm text-green-700">Payment</span><span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Paid</span></div>
              </div>
            </motion.div>

            {/* Buyer */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Buyer Details</h2>
              <p className="font-medium text-gray-900">{order.buyer.name}</p>
              <p className="text-sm text-gray-500 mb-3">{order.buyer.contact}</p>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2 text-gray-600"><Phone className="w-4 h-4" /> {order.buyer.phone}</p>
                <p className="flex items-center gap-2 text-gray-600"><Mail className="w-4 h-4" /> {order.buyer.email}</p>
              </div>
            </motion.div>

            {/* Shipping */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Shipping Address</h2>
              <p className="text-gray-600">{order.shipping.address}</p>
              <p className="text-gray-600">{order.shipping.city}, {order.shipping.state}</p>
              <p className="text-gray-600">{order.shipping.pincode}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
