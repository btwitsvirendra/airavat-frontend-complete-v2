'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Search, ChevronDown, Book, MessageSquare, Phone, Mail, Video, ShoppingBag, Truck, CreditCard, Shield, Package, Star, ArrowRight, PlayCircle } from 'lucide-react';

const FAQItem = ({ q, a, isOpen, onClick }: any) => (
  <div className="border-b last:border-0">
    <button onClick={onClick} className="w-full py-4 flex items-center justify-between text-left">
      <span className="font-medium text-gray-900">{q}</span>
      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
    </button>
    <AnimatePresence>
      {isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="pb-4 text-gray-600">{a}</p></motion.div>}
    </AnimatePresence>
  </div>
);

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const categories = [
    { icon: ShoppingBag, title: 'Buying on Airavat', desc: 'Orders, payments, returns', articles: 24, color: 'bg-blue-500' },
    { icon: Package, title: 'Selling on Airavat', desc: 'Setup store, list products', articles: 32, color: 'bg-purple-500' },
    { icon: Truck, title: 'Shipping & Delivery', desc: 'Track orders, shipping info', articles: 18, color: 'bg-green-500' },
    { icon: CreditCard, title: 'Payments & Billing', desc: 'Payment methods, invoicing', articles: 15, color: 'bg-amber-500' },
    { icon: Shield, title: 'Safety & Security', desc: 'Account security, protection', articles: 12, color: 'bg-red-500' },
  ];

  const faqs = [
    { q: 'How do I create a buyer account?', a: 'Visit registration, fill business details, verify email, complete GST verification. Once approved, start purchasing.' },
    { q: 'What payment methods are accepted?', a: 'Bank Transfer (NEFT/RTGS/IMPS), UPI, Credit/Debit cards, Net Banking. Sellers can offer credit terms.' },
    { q: 'How does the RFQ process work?', a: 'Create RFQ with requirements, receive quotes from suppliers, compare offers, select best quote to order.' },
    { q: 'What is Trade Assurance?', a: 'Buyer protection program ensuring safe transactions. Payment held until you confirm receipt of matching goods.' },
    { q: 'How do I become a verified seller?', a: 'Complete business profile, submit GST and documents, undergo verification, maintain good metrics.' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold mb-4">How can we help you?</h1>
            <p className="text-blue-100 mb-8">Search our knowledge base or browse categories</p>
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search articles, guides..." className="w-full pl-14 pr-6 py-4 rounded-2xl text-gray-900 text-lg focus:outline-none shadow-lg" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-12">
          {categories.map((cat, i) => (
            <motion.div key={i} whileHover={{ y: -4 }} className="bg-white rounded-xl border p-5 cursor-pointer hover:shadow-lg">
              <div className={`w-10 h-10 rounded-lg ${cat.color} flex items-center justify-center mb-3`}><cat.icon className="w-5 h-5 text-white" /></div>
              <h3 className="font-bold text-gray-900 mb-1">{cat.title}</h3>
              <p className="text-xs text-gray-500 mb-2">{cat.desc}</p>
              <span className="text-xs text-blue-600">{cat.articles} articles</span>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQs</h2>
            <div className="bg-white rounded-2xl border p-6">
              {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} isOpen={openFAQ === i} onClick={() => setOpenFAQ(openFAQ === i ? null : i)} />)}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-2">Need help?</h3>
              <p className="text-sm text-blue-100 mb-4">Support available 24/7</p>
              <div className="space-y-2">
                <Link href="/messages" className="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20"><MessageSquare className="w-5 h-5" /> Live Chat</Link>
                <a href="mailto:support@airavat.com" className="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20"><Mail className="w-5 h-5" /> Email</a>
                <a href="tel:1800-123-4567" className="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20"><Phone className="w-5 h-5" /> 1800-123-4567</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
