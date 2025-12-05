'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FileText, ChevronRight, CheckCircle, Clock, XCircle, MessageSquare, Download, Star, Shield, MapPin, Phone, Mail, Package, Truck, CreditCard, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

export default function QuoteDetailPage({ params }: { params: { id: string } }) {
  const [isAccepting, setIsAccepting] = useState(false);

  const quote = {
    id: 'QT-2024-001', status: 'pending', createdAt: 'Dec 4, 2024', validUntil: 'Dec 11, 2024',
    rfq: { id: 'RFQ-2024-089', title: 'Industrial LED Lighting Bulk Order' },
    supplier: { name: 'BrightTech Industries', verified: true, rating: 4.9, location: 'Mumbai', responseTime: '< 2 hours' },
    items: [
      { name: 'Industrial LED 500W', sku: 'LED-500W-001', qty: 100, unitPrice: 720, total: 72000, image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' },
      { name: 'LED Driver 500W', sku: 'DRV-500W-001', qty: 100, unitPrice: 340, total: 34000, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
    ],
    subtotal: 106000, gst: 19080, shipping: 0, discount: 5000, total: 120080,
    delivery: { days: '5-7 business days', method: 'Express Shipping' },
    payment: { terms: '50% Advance + 50% on Delivery', methods: ['Bank Transfer', 'UPI'] },
    note: 'We can offer additional 5% discount on orders above 200 units. Free installation support included.',
  };

  const handleAccept = async () => {
    setIsAccepting(true);
    await new Promise(r => setTimeout(r, 2000));
    setIsAccepting(false);
    toast.success('Quote accepted! Proceeding to checkout...');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/buyer/rfq" className="hover:text-blue-600">My RFQs</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href={`/rfq/${quote.rfq.id}`} className="hover:text-blue-600">{quote.rfq.id}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Quote</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Quote {quote.id}</h1>
              <p className="text-gray-500">For: {quote.rfq.title}</p>
            </div>
            <span className="px-4 py-2 bg-amber-100 text-amber-700 rounded-full font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4" /> Pending Review
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Supplier */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Supplier</h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">BT</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900">{quote.supplier.name}</p>
                    {quote.supplier.verified && <Shield className="w-4 h-4 text-blue-500" />}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                    <span className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-500 fill-current" /> {quote.supplier.rating}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {quote.supplier.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {quote.supplier.responseTime}</span>
                  </div>
                </div>
                <Link href="/messages" className="px-4 py-2 border rounded-lg text-sm font-medium flex items-center gap-1 hover:bg-gray-50">
                  <MessageSquare className="w-4 h-4" /> Message
                </Link>
              </div>
            </motion.div>

            {/* Items */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Quoted Items</h2>
              <div className="space-y-4">
                {quote.items.map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-16 h-16 rounded-lg overflow-hidden relative bg-gray-100">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500">SKU: {item.sku}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">₹{item.unitPrice} × {item.qty}</p>
                      <p className="font-bold text-gray-900">₹{item.total.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t space-y-2">
                <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span>₹{quote.subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">GST (18%)</span><span>₹{quote.gst.toLocaleString()}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Shipping</span><span className="text-green-600">Free</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Discount</span><span className="text-green-600">-₹{quote.discount.toLocaleString()}</span></div>
                <div className="flex justify-between text-xl font-bold pt-2 border-t"><span>Total</span><span className="text-blue-600">₹{quote.total.toLocaleString()}</span></div>
              </div>
            </motion.div>

            {/* Note */}
            {quote.note && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-blue-50 rounded-2xl p-4">
                <p className="text-sm text-blue-800"><strong>Supplier Note:</strong> {quote.note}</p>
              </motion.div>
            )}
          </div>

          <div className="space-y-6">
            {/* Validity */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h3 className="font-bold text-gray-900 mb-4">Quote Validity</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Created</span><span className="font-medium">{quote.createdAt}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Valid Until</span><span className="font-medium text-amber-600">{quote.validUntil}</span></div>
              </div>
            </motion.div>

            {/* Delivery */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Truck className="w-5 h-5 text-gray-500" /> Delivery</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Delivery Time</span><span className="font-medium">{quote.delivery.days}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Method</span><span className="font-medium">{quote.delivery.method}</span></div>
              </div>
            </motion.div>

            {/* Payment */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5 text-gray-500" /> Payment</h3>
              <p className="text-sm text-gray-600 mb-2">{quote.payment.terms}</p>
              <div className="flex gap-2">{quote.payment.methods.map((m, i) => <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">{m}</span>)}</div>
            </motion.div>

            {/* Actions */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
              <button onClick={handleAccept} disabled={isAccepting} className="w-full py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 flex items-center justify-center gap-2 disabled:opacity-50">
                <CheckCircle className="w-5 h-5" /> {isAccepting ? 'Processing...' : 'Accept Quote'}
              </button>
              <button className="w-full py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 flex items-center justify-center gap-2">
                <MessageSquare className="w-5 h-5" /> Negotiate
              </button>
              <button className="w-full py-3 text-gray-500 hover:text-red-600 text-sm">Decline Quote</button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
