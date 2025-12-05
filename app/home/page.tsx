'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Shield, Truck, CreditCard, Star, ChevronRight, Package, Users, Building, TrendingUp, CheckCircle, Zap, Factory, Lightbulb, Wrench, Box } from 'lucide-react';

const CategoryCard = ({ icon: Icon, name, count, color }: any) => (
  <motion.div whileHover={{ y: -4 }}>
    <Link href={`/products?category=${name}`} className="block bg-white rounded-xl border p-5 hover:shadow-lg transition-all text-center">
      <div className={`w-14 h-14 mx-auto mb-3 rounded-xl ${color} flex items-center justify-center`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="font-semibold text-gray-900">{name}</h3>
      <p className="text-sm text-gray-500">{count}+ products</p>
    </Link>
  </motion.div>
);

const ProductCard = ({ name, price, rating, image, supplier }: any) => (
  <motion.div whileHover={{ y: -4 }} className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-all">
    <div className="aspect-square relative bg-gray-100">
      <Image src={image} alt={name} fill className="object-cover" />
    </div>
    <div className="p-4">
      <h3 className="font-semibold text-gray-900 line-clamp-2">{name}</h3>
      <p className="text-sm text-gray-500">{supplier}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="text-lg font-bold text-blue-600">{price}</span>
        <div className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-500 fill-current" /><span className="text-sm">{rating}</span></div>
      </div>
    </div>
  </motion.div>
);

export default function HomePage() {
  const categories = [
    { icon: Lightbulb, name: 'Lighting', count: 2400, color: 'bg-amber-500' },
    { icon: Zap, name: 'Electrical', count: 3800, color: 'bg-blue-500' },
    { icon: Shield, name: 'Safety', count: 1500, color: 'bg-red-500' },
    { icon: Factory, name: 'Machinery', count: 890, color: 'bg-purple-500' },
    { icon: Wrench, name: 'Tools', count: 4200, color: 'bg-gray-700' },
    { icon: Box, name: 'Packaging', count: 2100, color: 'bg-green-500' },
  ];

  const products = [
    { name: 'Industrial LED 500W High Bay', price: '₹750', rating: 4.8, image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300', supplier: 'BrightTech' },
    { name: 'Heavy Duty Copper Wire 4mm', price: '₹175/m', rating: 4.5, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300', supplier: 'MetalCraft' },
    { name: 'Safety Helmet Yellow Industrial', price: '₹150', rating: 4.9, image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=300', supplier: 'SafetyFirst' },
    { name: 'Industrial Motor 5HP', price: '₹12,500', rating: 4.7, image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300', supplier: 'PowerTech' },
  ];

  const stats = [
    { icon: Package, value: '50,000+', label: 'Products' },
    { icon: Users, value: '10,000+', label: 'Buyers' },
    { icon: Building, value: '2,000+', label: 'Suppliers' },
    { icon: TrendingUp, value: '₹100Cr+', label: 'GMV' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">India's Leading B2B Marketplace</h1>
            <p className="text-xl text-blue-100 mb-8">Connect with verified suppliers, get competitive quotes, and grow your business</p>
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input type="text" placeholder="Search for products, suppliers..." className="w-full pl-14 pr-32 py-5 rounded-2xl text-gray-900 text-lg focus:outline-none shadow-2xl" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700">Search</button>
            </div>
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-blue-100">
              <span>Popular:</span>
              {['LED Lights', 'Copper Wire', 'Safety Helmets'].map(t => <Link key={t} href={`/search?q=${t}`} className="hover:text-white underline">{t}</Link>)}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="text-center">
                <s.icon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-3xl font-bold text-gray-900">{s.value}</p>
                <p className="text-gray-500">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
            <Link href="/categories" className="text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">View All <ChevronRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <CategoryCard {...cat} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
            <Link href="/products" className="text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">View All <ChevronRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <ProductCard {...p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose Airavat?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Trade Assurance', desc: 'Secure payments with buyer protection guarantee' },
              { icon: Truck, title: 'Fast Delivery', desc: 'Pan-India shipping with real-time tracking' },
              { icon: CreditCard, title: 'Flexible Payments', desc: 'Credit terms, escrow, and multiple payment options' },
            ].map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-all">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <f.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-4xl font-bold mb-4">Ready to grow your business?</h2>
            <p className="text-xl text-purple-100 mb-8">Join thousands of businesses buying and selling on Airavat</p>
            <div className="flex gap-4 justify-center">
              <Link href="/auth/register?type=buyer" className="px-8 py-4 bg-white text-purple-600 rounded-xl font-semibold hover:bg-purple-50 transition-colors">Start Buying</Link>
              <Link href="/auth/register?type=seller" className="px-8 py-4 bg-purple-500 text-white rounded-xl font-semibold hover:bg-purple-400 transition-colors border border-white/30">Start Selling</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
