'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, MapPin, CreditCard, CheckCircle, ChevronRight, ChevronLeft,
  Plus, Edit2, Truck, Shield, Clock, AlertCircle, Lock, Building, Home,
  Wallet, Banknote, Smartphone, Receipt, Gift, Tag, X, Check, Copy, Info,
} from 'lucide-react';
import { useAppSelector } from '@/lib/redux';
import toast from 'react-hot-toast';

// Step indicator component
const StepIndicator = ({ steps, currentStep }: { steps: string[]; currentStep: number }) => (
  <div className="flex items-center justify-center gap-2 mb-8">
    {steps.map((step, index) => (
      <div key={step} className="flex items-center">
        <div className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
          index < currentStep ? 'bg-green-100 text-green-700' :
          index === currentStep ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25' :
          'bg-gray-100 text-gray-400'
        }`}>
          {index < currentStep ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <span className="w-5 h-5 flex items-center justify-center text-sm font-bold">{index + 1}</span>
          )}
          <span className="text-sm font-medium hidden sm:inline">{step}</span>
        </div>
        {index < steps.length - 1 && (
          <div className={`w-8 md:w-16 h-0.5 mx-1 ${index < currentStep ? 'bg-green-400' : 'bg-gray-200'}`} />
        )}
      </div>
    ))}
  </div>
);

// Address Selection Card
const AddressCard = ({ address, isSelected, onSelect, onEdit }: any) => (
  <motion.div
    whileHover={{ y: -2 }}
    onClick={onSelect}
    className={`relative p-5 rounded-2xl border-2 cursor-pointer transition-all ${
      isSelected ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/10' : 'border-gray-200 hover:border-gray-300 bg-white'
    }`}
  >
    {isSelected && (
      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
        <Check className="w-4 h-4 text-white" />
      </div>
    )}
    <div className="flex items-start gap-3">
      <div className={`p-2 rounded-lg ${address.type === 'home' ? 'bg-amber-100' : 'bg-blue-100'}`}>
        {address.type === 'home' ? <Home className="w-5 h-5 text-amber-600" /> : <Building className="w-5 h-5 text-blue-600" />}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-semibold text-gray-900">{address.label}</h4>
          {address.isDefault && <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">Default</span>}
        </div>
        <p className="text-sm text-gray-600">{address.name}</p>
        <p className="text-sm text-gray-500">{address.line1}, {address.city}</p>
        <p className="text-sm text-gray-500">{address.state} - {address.pincode}</p>
        <p className="text-sm text-gray-500 mt-1">📞 {address.phone}</p>
      </div>
    </div>
    <button
      onClick={(e) => { e.stopPropagation(); onEdit(); }}
      className="absolute bottom-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
    >
      <Edit2 className="w-4 h-4 text-gray-500" />
    </button>
  </motion.div>
);

// Payment Method Card
const PaymentMethodCard = ({ method, isSelected, onSelect }: any) => (
  <motion.div
    whileHover={{ y: -2 }}
    onClick={onSelect}
    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
      isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'
    }`}
  >
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-xl ${isSelected ? 'bg-blue-100' : 'bg-gray-100'}`}>
        <method.icon className={`w-6 h-6 ${isSelected ? 'text-blue-600' : 'text-gray-600'}`} />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900">{method.name}</h4>
        <p className="text-sm text-gray-500">{method.description}</p>
      </div>
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
        isSelected ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
      }`}>
        {isSelected && <Check className="w-3 h-3 text-white" />}
      </div>
    </div>
  </motion.div>
);

// Order Item Row
const OrderItemRow = ({ item }: { item: any }) => (
  <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-100">
      <Image src={item.image} alt={item.name} fill className="object-cover" />
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="font-medium text-gray-900 truncate">{item.name}</h4>
      <p className="text-sm text-gray-500">{item.supplier}</p>
      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
    </div>
    <div className="text-right">
      <p className="font-bold text-gray-900">{item.total}</p>
      <p className="text-xs text-gray-500">{item.unitPrice} × {item.quantity}</p>
    </div>
  </div>
);

export default function CheckoutPage() {
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);
  const cartItems = useAppSelector((state) => state.cart.items);
  
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedShippingAddress, setSelectedShippingAddress] = useState<string | null>(null);
  const [selectedBillingAddress, setSelectedBillingAddress] = useState<string | null>(null);
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [notes, setNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const steps = ['Address', 'Payment', 'Review'];

  // Mock data
  const addresses = [
    { id: '1', label: 'Head Office', type: 'business', name: 'Vikram Sharma', phone: '+91 98765 43210', line1: '456 Business Tower, MG Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400001', isDefault: true },
    { id: '2', label: 'Warehouse A', type: 'business', name: 'Warehouse Manager', phone: '+91 98765 43211', line1: '123 Industrial Area', city: 'Navi Mumbai', state: 'Maharashtra', pincode: '400705', isDefault: false },
  ];

  const paymentMethods = [
    { id: 'bank', name: 'Bank Transfer / NEFT / RTGS', description: 'Pay via bank transfer', icon: Banknote },
    { id: 'upi', name: 'UPI Payment', description: 'Google Pay, PhonePe, Paytm', icon: Smartphone },
    { id: 'credit', name: 'Credit Terms (Net 30)', description: 'Pay within 30 days of delivery', icon: Receipt },
    { id: 'wallet', name: 'Wallet Balance', description: 'Available: ₹50,000', icon: Wallet },
  ];

  const orderItems = [
    { id: '1', name: 'Industrial LED Lights 500W', supplier: 'BrightTech Industries', quantity: 100, unitPrice: '₹750', total: '₹75,000', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' },
    { id: '2', name: 'Heavy Duty Copper Wire 4mm', supplier: 'MetalCraft Supplies', quantity: 200, unitPrice: '₹175', total: '₹35,000', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100' },
  ];

  const subtotal = 110000;
  const gst = 19800;
  const shipping = 0;
  const discount = appliedCoupon ? 5500 : 0;
  const total = subtotal + gst + shipping - discount;

  useEffect(() => {
    if (addresses.length > 0) {
      const defaultAddr = addresses.find(a => a.isDefault);
      setSelectedShippingAddress(defaultAddr?.id || addresses[0].id);
      setSelectedBillingAddress(defaultAddr?.id || addresses[0].id);
    }
  }, []);

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'SAVE5') {
      setAppliedCoupon({ code: 'SAVE5', discount: 5500, type: 'fixed' });
      toast.success('Coupon applied! You saved ₹5,500');
    } else {
      toast.error('Invalid coupon code');
    }
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    toast.success('Order placed successfully!');
    router.push('/buyer/orders/ORD-2024-1235');
  };

  const canProceed = () => {
    if (currentStep === 0) return selectedShippingAddress && (sameAsShipping || selectedBillingAddress);
    if (currentStep === 1) return selectedPaymentMethod;
    return true;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Link href="/cart" className="hover:text-blue-600 transition-colors">Cart</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Checkout</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          </motion.div>

          {/* Step Indicator */}
          <StepIndicator steps={steps} currentStep={currentStep} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {/* Step 1: Address Selection */}
                {currentStep === 0 && (
                  <motion.div key="address" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    {/* Shipping Address */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                          <Truck className="w-5 h-5 text-blue-500" />
                          Shipping Address
                        </h2>
                        <Link href="/buyer/addresses" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                          <Plus className="w-4 h-4" />
                          Add New
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {addresses.map(address => (
                          <AddressCard
                            key={address.id}
                            address={address}
                            isSelected={selectedShippingAddress === address.id}
                            onSelect={() => setSelectedShippingAddress(address.id)}
                            onEdit={() => {}}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Billing Address */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                          <Receipt className="w-5 h-5 text-purple-500" />
                          Billing Address
                        </h2>
                      </div>
                      <label className="flex items-center gap-3 mb-4 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={sameAsShipping}
                          onChange={(e) => setSameAsShipping(e.target.checked)}
                          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-gray-700">Same as shipping address</span>
                      </label>
                      {!sameAsShipping && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {addresses.map(address => (
                            <AddressCard
                              key={address.id}
                              address={address}
                              isSelected={selectedBillingAddress === address.id}
                              onSelect={() => setSelectedBillingAddress(address.id)}
                              onEdit={() => {}}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Payment Method */}
                {currentStep === 1 && (
                  <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                      <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
                        <CreditCard className="w-5 h-5 text-blue-500" />
                        Payment Method
                      </h2>
                      <div className="space-y-3">
                        {paymentMethods.map(method => (
                          <PaymentMethodCard
                            key={method.id}
                            method={method}
                            isSelected={selectedPaymentMethod === method.id}
                            onSelect={() => setSelectedPaymentMethod(method.id)}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Security Info */}
                    <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
                      <div className="flex gap-4">
                        <div className="p-2 bg-green-100 rounded-lg h-fit">
                          <Shield className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-green-900 mb-1">Secure Payment</h3>
                          <p className="text-sm text-green-700">Your payment information is encrypted and secure. We never store your card details.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Review Order */}
                {currentStep === 2 && (
                  <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                    {/* Order Items */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                      <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
                        <ShoppingCart className="w-5 h-5 text-blue-500" />
                        Order Items ({orderItems.length})
                      </h2>
                      <div className="divide-y divide-gray-100">
                        {orderItems.map(item => <OrderItemRow key={item.id} item={item} />)}
                      </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                      <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
                        <Truck className="w-5 h-5 text-blue-500" />
                        Delivery Information
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Shipping Address</p>
                          {selectedShippingAddress && (
                            <div className="p-3 bg-gray-50 rounded-lg">
                              {addresses.filter(a => a.id === selectedShippingAddress).map(a => (
                                <div key={a.id}>
                                  <p className="font-medium text-gray-900">{a.label}</p>
                                  <p className="text-sm text-gray-600">{a.line1}, {a.city}</p>
                                  <p className="text-sm text-gray-600">{a.state} - {a.pincode}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            {paymentMethods.filter(m => m.id === selectedPaymentMethod).map(m => (
                              <div key={m.id} className="flex items-center gap-3">
                                <m.icon className="w-5 h-5 text-gray-600" />
                                <span className="font-medium text-gray-900">{m.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Order Notes */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                      <h2 className="text-lg font-bold text-gray-900 mb-4">Order Notes (Optional)</h2>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Add any special instructions for your order..."
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-6">
                {currentStep > 0 ? (
                  <button
                    onClick={() => setCurrentStep(prev => prev - 1)}
                    className="flex items-center gap-2 px-6 py-3 text-gray-700 font-medium hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Back
                  </button>
                ) : (
                  <Link href="/cart" className="flex items-center gap-2 px-6 py-3 text-gray-700 font-medium hover:bg-gray-100 rounded-xl transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                    Back to Cart
                  </Link>
                )}

                {currentStep < steps.length - 1 ? (
                  <button
                    onClick={() => setCurrentStep(prev => prev + 1)}
                    disabled={!canProceed()}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                    <ChevronRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="w-5 h-5" />
                        Place Order
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
                
                {/* Items Preview */}
                <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
                  {orderItems.slice(0, 2).map(item => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium">{item.total}</p>
                    </div>
                  ))}
                  {orderItems.length > 2 && (
                    <p className="text-sm text-gray-500 text-center">+{orderItems.length - 2} more items</p>
                  )}
                </div>

                {/* Coupon Code */}
                <div className="mb-4 pb-4 border-b border-gray-100">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Coupon Code</label>
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-green-600" />
                        <span className="font-medium text-green-700">{appliedCoupon.code}</span>
                      </div>
                      <button onClick={() => { setAppliedCoupon(null); setCouponCode(''); }} className="text-red-500 hover:text-red-600">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        placeholder="Enter code"
                        className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button onClick={handleApplyCoupon} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                        Apply
                      </button>
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-1">Try: SAVE5 for ₹5,500 off</p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="text-gray-900">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">GST (18%)</span>
                    <span className="text-gray-900">₹{gst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Shipping</span>
                    <span className="text-green-600 font-medium">FREE</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600">Discount</span>
                      <span className="text-green-600 font-medium">-₹{discount.toLocaleString()}</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-gray-900">₹{total.toLocaleString()}</span>
                </div>

                {/* Trust Badges */}
                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Shield className="w-5 h-5 text-green-500" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Truck className="w-5 h-5 text-blue-500" />
                    <span>Free shipping on orders above ₹10,000</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Clock className="w-5 h-5 text-amber-500" />
                    <span>Estimated delivery: 5-7 business days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
