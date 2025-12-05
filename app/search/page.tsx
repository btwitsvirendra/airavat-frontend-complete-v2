'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, Grid, List, ChevronDown, Star, Heart, ShoppingCart,
  MapPin, Shield, Truck, Clock, X, SlidersHorizontal, Check, ArrowUpDown,
} from 'lucide-react';
import toast from 'react-hot-toast';

const ProductCard = ({ product, viewMode }: { product: any; viewMode: 'grid' | 'list' }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  if (viewMode === 'list') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl border p-4 hover:shadow-lg transition-all flex gap-4">
        <div className="relative w-32 h-32 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
          <button onClick={() => setIsFavorite(!isFavorite)} className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow">
            <Heart className={`w-4 h-4 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
          </button>
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <Link href={`/products/${product.id}`}><h3 className="font-semibold text-gray-900 hover:text-blue-600">{product.name}</h3></Link>
              <p className="text-sm text-gray-500">{product.supplier} {product.verified && <Shield className="w-3 h-3 inline text-blue-500" />}</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-gray-900">{product.price}</p>
              <p className="text-xs text-gray-500">MOQ: {product.moq}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <span className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-500 fill-current" /> {product.rating} ({product.reviews})</span>
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {product.location}</span>
            <span className="flex items-center gap-1"><Truck className="w-4 h-4" /> {product.shipping}</span>
          </div>
          <div className="flex gap-2 mt-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-1"><ShoppingCart className="w-4 h-4" /> Add to Cart</button>
            <button className="px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50">Get Quote</button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} whileHover={{ y: -4 }} className="bg-white rounded-xl border overflow-hidden hover:shadow-xl transition-all group">
      <div className="relative aspect-square bg-gray-100">
        <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        <button onClick={() => setIsFavorite(!isFavorite)} className="absolute top-3 right-3 p-2 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className={`w-4 h-4 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
        </button>
        {product.verified && <span className="absolute top-3 left-3 px-2 py-1 bg-blue-600 text-white text-xs font-bold rounded flex items-center gap-1"><Shield className="w-3 h-3" /> Verified</span>}
      </div>
      <div className="p-4">
        <Link href={`/products/${product.id}`}><h3 className="font-semibold text-gray-900 line-clamp-2 hover:text-blue-600">{product.name}</h3></Link>
        <p className="text-sm text-gray-500 mt-1">{product.supplier}</p>
        <div className="flex items-center gap-2 mt-2">
          <Star className="w-4 h-4 text-amber-500 fill-current" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews} reviews)</span>
        </div>
        <div className="flex items-end justify-between mt-3">
          <div><p className="text-xl font-bold text-gray-900">{product.price}</p><p className="text-xs text-gray-500">MOQ: {product.moq}</p></div>
          <button onClick={() => toast.success('Added to cart')} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"><ShoppingCart className="w-5 h-5" /></button>
        </div>
      </div>
    </motion.div>
  );
};

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const products = [
    { id: '1', name: 'Industrial LED Light 500W High Bay', supplier: 'BrightTech Industries', price: '₹750', moq: 50, rating: 4.8, reviews: 124, location: 'Mumbai', shipping: 'Free Shipping', verified: true, image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=400' },
    { id: '2', name: 'Heavy Duty Copper Wire 4mm', supplier: 'MetalCraft Supplies', price: '₹175/m', moq: 100, rating: 4.5, reviews: 89, location: 'Gujarat', shipping: '2-3 days', verified: true, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
    { id: '3', name: 'Safety Helmet Yellow Industrial', supplier: 'SafetyFirst Ltd', price: '₹150', moq: 25, rating: 4.9, reviews: 256, location: 'Delhi', shipping: 'Free Shipping', verified: false, image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400' },
    { id: '4', name: 'PVC Pipe 2 Inch Premium', supplier: 'PipeMaster Corp', price: '₹35/ft', moq: 200, rating: 4.3, reviews: 67, location: 'Chennai', shipping: '3-5 days', verified: true, image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400' },
    { id: '5', name: 'Industrial Motor 5HP', supplier: 'PowerTech Motors', price: '₹12,500', moq: 5, rating: 4.7, reviews: 45, location: 'Pune', shipping: 'Free Shipping', verified: true, image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400' },
    { id: '6', name: 'Steel Sheet 2mm Galvanized', supplier: 'SteelMax India', price: '₹85/kg', moq: 100, rating: 4.6, reviews: 178, location: 'Jamshedpur', shipping: '4-6 days', verified: false, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
  ];

  const categories = ['Industrial Equipment', 'Electrical', 'Safety Gear', 'Raw Materials', 'Machinery'];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" defaultValue={query} placeholder="Search products, suppliers..." className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <p className="text-gray-500 mt-2">Showing {products.length} results {query && `for "${query}"`}</p>
        </motion.div>

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-xl border p-5 sticky top-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><SlidersHorizontal className="w-5 h-5" /> Filters</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Categories</h4>
                  <div className="space-y-2">
                    {categories.map(cat => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => setSelectedCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat])} className="w-4 h-4 rounded border-gray-300 text-blue-600" />
                        <span className="text-sm text-gray-600">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
                  <div className="flex gap-2">
                    <input type="number" placeholder="Min" className="w-full px-3 py-2 border rounded-lg text-sm" />
                    <input type="number" placeholder="Max" className="w-full px-3 py-2 border rounded-lg text-sm" />
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Rating</h4>
                  {[4, 3, 2, 1].map(r => (
                    <label key={r} className="flex items-center gap-2 cursor-pointer py-1">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600" />
                      <div className="flex items-center gap-1">
                        {[1,2,3,4,5].map(i => <Star key={i} className={`w-4 h-4 ${i <= r ? 'text-amber-500 fill-current' : 'text-gray-300'}`} />)}
                        <span className="text-sm text-gray-500">& up</span>
                      </div>
                    </label>
                  ))}
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Supplier</h4>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600" /><span className="text-sm text-gray-600">Verified Only</span><Shield className="w-4 h-4 text-blue-500" /></label>
                </div>

                <button className="w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">Apply Filters</button>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4">
              <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex items-center gap-2 px-4 py-2 border rounded-lg"><Filter className="w-4 h-4" /> Filters</button>
              <div className="flex items-center gap-3 ml-auto">
                <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-4 py-2 border rounded-lg text-sm bg-white">
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                </select>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-white shadow' : ''}`}><Grid className="w-4 h-4" /></button>
                  <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-white shadow' : ''}`}><List className="w-4 h-4" /></button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-4'}>
              {products.map(product => <ProductCard key={product.id} product={product} viewMode={viewMode} />)}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map(p => (
                  <button key={p} className={`w-10 h-10 rounded-lg font-medium ${p === 1 ? 'bg-blue-600 text-white' : 'border hover:bg-gray-50'}`}>{p}</button>
                ))}
                <span className="px-2 text-gray-400">...</span>
                <button className="w-10 h-10 rounded-lg border hover:bg-gray-50 font-medium">20</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
