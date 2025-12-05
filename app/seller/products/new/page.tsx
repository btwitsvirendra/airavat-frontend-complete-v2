'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Package, ChevronRight, Upload, X, Plus, Save, Eye, Trash2, ImagePlus,
  DollarSign, Layers, Tag, FileText, Settings, AlertCircle, Check, Loader2,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductFormPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');
  const [images, setImages] = useState<string[]>(['https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=400']);
  const [product, setProduct] = useState({
    name: '', description: '', category: '', subcategory: '', brand: '',
    sku: '', price: '', comparePrice: '', costPrice: '', moq: '1', maxQty: '',
    stock: '', weight: '', dimensions: '', hsnCode: '', gstRate: '18',
    status: 'draft', featured: false, tags: [] as string[],
  });
  const [variants, setVariants] = useState([{ name: '', options: '' }]);
  const [specifications, setSpecifications] = useState([{ key: '', value: '' }]);

  const categories = ['Industrial Equipment', 'Electrical', 'Safety Gear', 'Raw Materials', 'Machinery', 'Packaging'];
  const tabs = [
    { id: 'basic', label: 'Basic Info', icon: Package },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
    { id: 'inventory', label: 'Inventory', icon: Layers },
    { id: 'variants', label: 'Variants', icon: Tag },
    { id: 'seo', label: 'SEO', icon: FileText },
  ];

  const handleImageUpload = () => {
    const newImage = `https://images.unsplash.com/photo-${Date.now()}?w=400`;
    setImages([...images, newImage]);
    toast.success('Image uploaded');
  };

  const handleSubmit = async (status: string) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setIsLoading(false);
    toast.success(status === 'active' ? 'Product published!' : 'Draft saved!');
    router.push('/seller/products');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Link href="/seller" className="hover:text-blue-600">Dashboard</Link><ChevronRight className="w-4 h-4" />
              <Link href="/seller/products" className="hover:text-blue-600">Products</Link><ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Add Product</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Add New Product</h1>
          </div>
          <div className="flex gap-3">
            <button onClick={() => handleSubmit('draft')} disabled={isLoading} className="px-5 py-2.5 border rounded-xl font-medium hover:bg-gray-50 flex items-center gap-2">
              <Save className="w-4 h-4" /> Save Draft
            </button>
            <button onClick={() => handleSubmit('active')} disabled={isLoading} className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 flex items-center gap-2 shadow-lg shadow-blue-500/25">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              {isLoading ? 'Publishing...' : 'Publish'}
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border p-4 sticky top-6">
              <nav className="space-y-1">
                {tabs.map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${activeTab === tab.id ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                    <tab.icon className="w-5 h-5" />{tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Images */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><ImagePlus className="w-5 h-5 text-gray-500" /> Product Images</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 group">
                    <Image src={img} alt={`Product ${i + 1}`} fill className="object-cover" />
                    <button onClick={() => setImages(images.filter((_, idx) => idx !== i))} className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-4 h-4" />
                    </button>
                    {i === 0 && <span className="absolute bottom-2 left-2 px-2 py-1 bg-blue-600 text-white text-xs rounded">Main</span>}
                  </div>
                ))}
                <button onClick={handleImageUpload} className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 hover:border-blue-400 hover:bg-blue-50 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400" />
                  <span className="text-sm text-gray-500">Upload</span>
                </button>
              </div>
            </motion.div>

            {/* Basic Info */}
            {activeTab === 'basic' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border p-6 space-y-6">
                <h2 className="text-lg font-bold text-gray-900">Basic Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
                    <input type="text" value={product.name} onChange={e => setProduct({ ...product, name: e.target.value })} placeholder="e.g., Industrial LED Light 500W" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                    <select value={product.category} onChange={e => setProduct({ ...product, category: e.target.value })} className="w-full px-4 py-3 border rounded-xl bg-white focus:ring-2 focus:ring-blue-500">
                      <option value="">Select category</option>
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
                    <input type="text" value={product.brand} onChange={e => setProduct({ ...product, brand: e.target.value })} placeholder="Brand name" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea value={product.description} onChange={e => setProduct({ ...product, description: e.target.value })} rows={4} placeholder="Describe your product..." className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 resize-none" />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Pricing */}
            {activeTab === 'pricing' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border p-6 space-y-6">
                <h2 className="text-lg font-bold text-gray-900">Pricing</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Selling Price *</label>
                    <div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span><input type="number" value={product.price} onChange={e => setProduct({ ...product, price: e.target.value })} placeholder="0.00" className="w-full pl-8 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" /></div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Compare Price</label>
                    <div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span><input type="number" value={product.comparePrice} onChange={e => setProduct({ ...product, comparePrice: e.target.value })} placeholder="0.00" className="w-full pl-8 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" /></div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cost Price</label>
                    <div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span><input type="number" value={product.costPrice} onChange={e => setProduct({ ...product, costPrice: e.target.value })} placeholder="0.00" className="w-full pl-8 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" /></div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">MOQ</label>
                    <input type="number" value={product.moq} onChange={e => setProduct({ ...product, moq: e.target.value })} placeholder="1" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">HSN Code</label>
                    <input type="text" value={product.hsnCode} onChange={e => setProduct({ ...product, hsnCode: e.target.value })} placeholder="e.g., 8541" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">GST Rate</label>
                    <select value={product.gstRate} onChange={e => setProduct({ ...product, gstRate: e.target.value })} className="w-full px-4 py-3 border rounded-xl bg-white focus:ring-2 focus:ring-blue-500">
                      <option value="0">0%</option><option value="5">5%</option><option value="12">12%</option><option value="18">18%</option><option value="28">28%</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Inventory */}
            {activeTab === 'inventory' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border p-6 space-y-6">
                <h2 className="text-lg font-bold text-gray-900">Inventory</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">SKU</label>
                    <input type="text" value={product.sku} onChange={e => setProduct({ ...product, sku: e.target.value })} placeholder="e.g., LED-500W-001" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 font-mono" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Stock Quantity</label>
                    <input type="number" value={product.stock} onChange={e => setProduct({ ...product, stock: e.target.value })} placeholder="0" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                    <input type="number" value={product.weight} onChange={e => setProduct({ ...product, weight: e.target.value })} placeholder="0.00" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Dimensions (L×W×H cm)</label>
                    <input type="text" value={product.dimensions} onChange={e => setProduct({ ...product, dimensions: e.target.value })} placeholder="e.g., 30×20×10" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Variants */}
            {activeTab === 'variants' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900">Variants</h2>
                  <button onClick={() => setVariants([...variants, { name: '', options: '' }])} className="text-sm text-blue-600 font-medium flex items-center gap-1"><Plus className="w-4 h-4" /> Add Variant</button>
                </div>
                {variants.map((v, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="flex-1">
                      <input type="text" value={v.name} onChange={e => setVariants(variants.map((va, idx) => idx === i ? { ...va, name: e.target.value } : va))} placeholder="Variant name (e.g., Size, Color)" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 mb-2" />
                      <input type="text" value={v.options} onChange={e => setVariants(variants.map((va, idx) => idx === i ? { ...va, options: e.target.value } : va))} placeholder="Options (comma separated)" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <button onClick={() => setVariants(variants.filter((_, idx) => idx !== i))} className="p-2 hover:bg-red-50 rounded-lg text-red-500"><Trash2 className="w-5 h-5" /></button>
                  </div>
                ))}
              </motion.div>
            )}

            {/* SEO */}
            {activeTab === 'seo' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border p-6 space-y-6">
                <h2 className="text-lg font-bold text-gray-900">SEO Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta Title</label>
                    <input type="text" placeholder="SEO optimized title" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
                    <textarea rows={3} placeholder="Brief description for search engines" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                    <input type="text" placeholder="Add tags (comma separated)" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
