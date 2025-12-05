'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, ChevronRight, ChevronLeft, Check, Package, MapPin, Calendar,
  Upload, X, Plus, Trash2, AlertCircle, Info, Camera, File, Paperclip,
  Building, Clock, DollarSign, Truck, Shield, Star, Send, Eye,
} from 'lucide-react';
import toast from 'react-hot-toast';

// Step Indicator
const StepIndicator = ({ steps, currentStep }: { steps: { title: string; desc: string }[]; currentStep: number }) => (
  <div className="flex items-center justify-between mb-8 relative">
    <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 -z-10" />
    <div className="absolute top-5 left-0 h-0.5 bg-blue-600 -z-10 transition-all" style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }} />
    {steps.map((step, index) => (
      <div key={index} className="flex flex-col items-center">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
          index < currentStep ? 'bg-green-500 text-white' :
          index === currentStep ? 'bg-blue-600 text-white ring-4 ring-blue-100' :
          'bg-gray-200 text-gray-500'
        }`}>
          {index < currentStep ? <Check className="w-5 h-5" /> : index + 1}
        </div>
        <p className={`text-sm font-medium mt-2 ${index <= currentStep ? 'text-gray-900' : 'text-gray-400'}`}>{step.title}</p>
        <p className="text-xs text-gray-500 hidden md:block">{step.desc}</p>
      </div>
    ))}
  </div>
);

// File Upload Component
const FileUpload = ({ files, setFiles }: { files: File[]; setFiles: (files: File[]) => void }) => {
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const newFiles = Array.from(e.dataTransfer.files);
    setFiles([...files, ...newFiles]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles([...files, ...newFiles]);
    }
  };

  return (
    <div>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer"
      >
        <input type="file" multiple onChange={handleFileInput} className="hidden" id="file-upload" accept="image/*,.pdf,.doc,.docx" />
        <label htmlFor="file-upload" className="cursor-pointer">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-blue-500" />
          </div>
          <p className="text-gray-900 font-medium mb-1">Drop files here or click to upload</p>
          <p className="text-sm text-gray-500">Support: Images, PDF, DOC (Max 10MB each)</p>
        </label>
      </div>
      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((file, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <File className="w-5 h-5 text-gray-500" />
              <span className="flex-1 text-sm text-gray-700 truncate">{file.name}</span>
              <span className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB</span>
              <button onClick={() => setFiles(files.filter((_, i) => i !== index))} className="p-1 hover:bg-gray-200 rounded">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Product Item Component
const ProductItem = ({ item, index, onUpdate, onRemove }: any) => (
  <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="p-5 bg-gray-50 rounded-xl border border-gray-100">
    <div className="flex items-start justify-between mb-4">
      <h4 className="font-medium text-gray-900">Product {index + 1}</h4>
      {index > 0 && (
        <button onClick={onRemove} className="p-1.5 hover:bg-red-100 rounded-lg text-red-500">
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
        <input
          type="text"
          value={item.name}
          onChange={(e) => onUpdate({ ...item, name: e.target.value })}
          placeholder="e.g., Industrial LED Lights 500W"
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
        <input
          type="number"
          value={item.quantity}
          onChange={(e) => onUpdate({ ...item, quantity: e.target.value })}
          placeholder="e.g., 500"
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
        <select
          value={item.unit}
          onChange={(e) => onUpdate({ ...item, unit: e.target.value })}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="pieces">Pieces</option>
          <option value="kg">Kilograms</option>
          <option value="meters">Meters</option>
          <option value="liters">Liters</option>
          <option value="sets">Sets</option>
          <option value="boxes">Boxes</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">Specifications</label>
        <textarea
          value={item.specs}
          onChange={(e) => onUpdate({ ...item, specs: e.target.value })}
          placeholder="Color, size, material, or any specific requirements..."
          rows={2}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>
    </div>
  </motion.div>
);

export default function RFQCreatePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    products: [{ name: '', quantity: '', unit: 'pieces', specs: '' }],
    description: '',
    budget: '',
    budgetType: 'total',
    deliveryLocation: '',
    deliveryPincode: '',
    deliveryDate: '',
    paymentTerms: 'advance',
    files: [] as File[],
    preferredSuppliers: 'any',
    validityDays: '7',
  });

  const steps = [
    { title: 'Products', desc: 'What do you need?' },
    { title: 'Details', desc: 'Specifications' },
    { title: 'Delivery', desc: 'Where & When' },
    { title: 'Review', desc: 'Confirm & Submit' },
  ];

  const categories = [
    'Industrial Equipment', 'Electrical & Electronics', 'Safety Equipment',
    'Raw Materials', 'Machinery', 'Packaging', 'Chemicals', 'Textiles', 'Other'
  ];

  const addProduct = () => {
    setFormData({
      ...formData,
      products: [...formData.products, { name: '', quantity: '', unit: 'pieces', specs: '' }]
    });
  };

  const updateProduct = (index: number, product: any) => {
    const newProducts = [...formData.products];
    newProducts[index] = product;
    setFormData({ ...formData, products: newProducts });
  };

  const removeProduct = (index: number) => {
    setFormData({
      ...formData,
      products: formData.products.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    toast.success('RFQ submitted successfully! Suppliers will start sending quotes.');
    router.push('/buyer/rfq');
  };

  const canProceed = () => {
    if (currentStep === 0) {
      return formData.products.every(p => p.name && p.quantity) && formData.category;
    }
    if (currentStep === 1) {
      return formData.description || formData.products.some(p => p.specs);
    }
    if (currentStep === 2) {
      return formData.deliveryLocation && formData.deliveryDate;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="p-6 lg:p-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Link href="/buyer/dashboard" className="hover:text-blue-600">Dashboard</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/buyer/rfq" className="hover:text-blue-600">RFQs</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Create New</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <FileText className="w-8 h-8 text-purple-500" />
              Request for Quotation
            </h1>
            <p className="text-gray-500 mt-1">Get competitive quotes from verified suppliers</p>
          </motion.div>

          {/* Step Indicator */}
          <StepIndicator steps={steps} currentStep={currentStep} />

          {/* Form Content */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6"
          >
            {/* Step 1: Products */}
            {currentStep === 0 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">RFQ Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Industrial Equipment for Factory Setup"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">Select a category</option>
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-medium text-gray-700">Products *</label>
                    <button onClick={addProduct} className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                      <Plus className="w-4 h-4" /> Add More
                    </button>
                  </div>
                  <AnimatePresence>
                    <div className="space-y-4">
                      {formData.products.map((product, index) => (
                        <ProductItem
                          key={index}
                          item={product}
                          index={index}
                          onUpdate={(p: any) => updateProduct(index, p)}
                          onRemove={() => removeProduct(index)}
                        />
                      ))}
                    </div>
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* Step 2: Details */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Requirements</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe any specific requirements, quality standards, certifications needed, etc."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget (Optional)</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                      <input
                        type="text"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        placeholder="Enter amount"
                        className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget Type</label>
                    <select
                      value={formData.budgetType}
                      onChange={(e) => setFormData({ ...formData, budgetType: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      <option value="total">Total Budget</option>
                      <option value="per-unit">Per Unit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Attachments</label>
                  <FileUpload files={formData.files} setFiles={(files) => setFormData({ ...formData, files })} />
                </div>
              </div>
            )}

            {/* Step 3: Delivery */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Location *</label>
                  <input
                    type="text"
                    value={formData.deliveryLocation}
                    onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
                    placeholder="City, State"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pincode</label>
                    <input
                      type="text"
                      value={formData.deliveryPincode}
                      onChange={(e) => setFormData({ ...formData, deliveryPincode: e.target.value })}
                      placeholder="400001"
                      maxLength={6}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Required By *</label>
                    <input
                      type="date"
                      value={formData.deliveryDate}
                      onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Terms</label>
                  <select
                    value={formData.paymentTerms}
                    onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="advance">100% Advance</option>
                    <option value="partial">50% Advance + 50% on Delivery</option>
                    <option value="credit">Credit Terms (Net 30)</option>
                    <option value="lc">Letter of Credit</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">RFQ Validity</label>
                  <select
                    value={formData.validityDays}
                    onChange={(e) => setFormData({ ...formData, validityDays: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="3">3 Days</option>
                    <option value="7">7 Days</option>
                    <option value="14">14 Days</option>
                    <option value="30">30 Days</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                  <div className="flex gap-3">
                    <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-900">Review your RFQ</p>
                      <p className="text-sm text-blue-700">Please review all details before submitting. Suppliers will receive this request and start sending quotes.</p>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Package className="w-5 h-5 text-gray-500" /> Products
                    </h4>
                    {formData.products.map((p, i) => (
                      <div key={i} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                        <span className="text-gray-700">{p.name || 'Unnamed Product'}</span>
                        <span className="text-gray-500">{p.quantity} {p.unit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-gray-500" /> Delivery
                      </h4>
                      <p className="text-gray-600">{formData.deliveryLocation || 'Not specified'}</p>
                      <p className="text-gray-500 text-sm mt-1">By: {formData.deliveryDate || 'Not specified'}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-gray-500" /> Budget
                      </h4>
                      <p className="text-gray-600">{formData.budget ? `₹${formData.budget} (${formData.budgetType})` : 'Not specified'}</p>
                      <p className="text-gray-500 text-sm mt-1">Payment: {formData.paymentTerms}</p>
                    </div>
                  </div>

                  {formData.description && (
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h4 className="font-semibold text-gray-900 mb-2">Requirements</h4>
                      <p className="text-gray-600 text-sm">{formData.description}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            {currentStep > 0 ? (
              <button onClick={() => setCurrentStep(prev => prev - 1)} className="flex items-center gap-2 px-6 py-3 text-gray-700 font-medium hover:bg-gray-100 rounded-xl transition-colors">
                <ChevronLeft className="w-5 h-5" /> Back
              </button>
            ) : (
              <Link href="/buyer/rfq" className="flex items-center gap-2 px-6 py-3 text-gray-700 font-medium hover:bg-gray-100 rounded-xl transition-colors">
                <ChevronLeft className="w-5 h-5" /> Cancel
              </Link>
            )}

            {currentStep < steps.length - 1 ? (
              <button onClick={() => setCurrentStep(prev => prev + 1)} disabled={!canProceed()} className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                Continue <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={isSubmitting} className="flex items-center gap-2 px-8 py-3 bg-purple-600 text-white font-medium rounded-xl hover:bg-purple-700 transition-colors disabled:opacity-50">
                {isSubmitting ? (
                  <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Submitting...</>
                ) : (
                  <><Send className="w-5 h-5" /> Submit RFQ</>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
