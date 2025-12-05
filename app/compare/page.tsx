'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Scale, X, Plus, ShoppingCart, Star, Check, Minus, ChevronRight, Heart } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ComparePage() {
  const [products, setProducts] = useState([
    { id: '1', name: 'Industrial LED 500W', price: 750, rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300', specs: { power: '500W', lumens: '65,000 lm', temp: '5000K', ip: 'IP65', warranty: '3 Years', lifespan: '50,000 hrs' } },
    { id: '2', name: 'LED High Bay 400W', price: 650, rating: 4.5, reviews: 89, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300', specs: { power: '400W', lumens: '52,000 lm', temp: '4500K', ip: 'IP54', warranty: '2 Years', lifespan: '40,000 hrs' } },
    { id: '3', name: 'Premium LED 600W', price: 950, rating: 4.9, reviews: 56, image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300', specs: { power: '600W', lumens: '78,000 lm', temp: '5500K', ip: 'IP66', warranty: '5 Years', lifespan: '60,000 hrs' } },
  ]);

  const specs = [
    { key: 'power', label: 'Power' },
    { key: 'lumens', label: 'Lumens' },
    { key: 'temp', label: 'Color Temperature' },
    { key: 'ip', label: 'IP Rating' },
    { key: 'warranty', label: 'Warranty' },
    { key: 'lifespan', label: 'Lifespan' },
  ];

  const removeProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    toast.success('Product removed');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/products" className="hover:text-blue-600">Products</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Compare</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Scale className="w-8 h-8 text-purple-500" /> Compare Products
          </h1>
          <p className="text-gray-500 mt-1">Compare up to 4 products side by side</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border overflow-hidden">
          {/* Header Row - Product Cards */}
          <div className="grid grid-cols-4 border-b">
            <div className="p-4 bg-gray-50 font-medium text-gray-700 flex items-center">Products</div>
            {products.map((product, i) => (
              <motion.div key={product.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }} className="p-4 border-l relative group">
                <button onClick={() => removeProduct(product.id)} className="absolute top-2 right-2 p-1 bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100">
                  <X className="w-4 h-4" />
                </button>
                <div className="aspect-square w-full rounded-xl overflow-hidden bg-gray-100 relative mb-3">
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  <span className="text-sm font-medium">{product.rating}</span>
                  <span className="text-xs text-gray-400">({product.reviews})</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-3">₹{product.price}</p>
                <button onClick={() => toast.success('Added to cart')} className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-1">
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
              </motion.div>
            ))}
            {products.length < 4 && (
              <div className="p-4 border-l flex items-center justify-center">
                <Link href="/products" className="flex flex-col items-center gap-2 p-8 border-2 border-dashed rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-colors">
                  <Plus className="w-8 h-8 text-gray-400" />
                  <span className="text-sm text-gray-500">Add Product</span>
                </Link>
              </div>
            )}
          </div>

          {/* Spec Rows */}
          {specs.map((spec, i) => (
            <div key={spec.key} className={`grid grid-cols-4 ${i % 2 === 0 ? 'bg-gray-50' : ''}`}>
              <div className="p-4 font-medium text-gray-700">{spec.label}</div>
              {products.map(product => (
                <div key={product.id} className="p-4 border-l text-center">
                  <span className="font-semibold text-gray-900">{product.specs[spec.key as keyof typeof product.specs]}</span>
                </div>
              ))}
              {products.length < 4 && <div className="p-4 border-l" />}
            </div>
          ))}

          {/* Price Row */}
          <div className="grid grid-cols-4 bg-blue-50 border-t">
            <div className="p-4 font-medium text-blue-900">Best Value</div>
            {products.map(product => {
              const isBest = product.price === Math.min(...products.map(p => p.price));
              return (
                <div key={product.id} className="p-4 border-l text-center">
                  {isBest && <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Best Price</span>}
                </div>
              );
            })}
            {products.length < 4 && <div className="p-4 border-l" />}
          </div>
        </motion.div>

        {products.length === 0 && (
          <div className="bg-white rounded-2xl border p-12 text-center">
            <Scale className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products to compare</h3>
            <p className="text-gray-500 mb-4">Add products to compare their features</p>
            <Link href="/products" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">
              Browse Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
