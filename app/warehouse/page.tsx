'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Warehouse, 
  MapPin, 
  Layers, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import apiClient from '@/lib/api/client-v2';

// --- Types ---
interface WarehouseType {
  id: string;
  name: string;
  code: string;
  city: string;
  state: string;
  capacity: number;
  capacityUnit: string;
  pricePerUnit: number;
  image?: string;
}

// --- Mock Data (Replace with real API call later) ---
const MOCK_WAREHOUSES: WarehouseType[] = [
  {
    id: 'wh1',
    name: 'Jebel Ali Logistics Hub',
    code: 'DXB-JAFZA-01',
    city: 'Dubai',
    state: 'Dubai',
    capacity: 5000,
    capacityUnit: 'CBM',
    pricePerUnit: 45,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: 'wh2',
    name: 'Sharjah Industrial Zone 10',
    code: 'SHJ-IND-10',
    city: 'Sharjah',
    state: 'Sharjah',
    capacity: 2500,
    capacityUnit: 'SQFT',
    pricePerUnit: 30,
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&auto=format&fit=crop&q=60'
  }
];

export default function WarehouseBookingPage() {
  const [warehouses, setWarehouses] = useState<WarehouseType[]>(MOCK_WAREHOUSES);
  const [selectedWarehouse, setSelectedWarehouse] = useState<WarehouseType | null>(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [quantity, setQuantity] = useState(500);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const calculateTotal = () => {
    if (!selectedWarehouse) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = startDate && endDate ? Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) : 1;
    return quantity * selectedWarehouse.pricePerUnit * Math.max(1, days);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      {/* Header Section */}
      <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <span className="text-orange-600 font-semibold tracking-wider text-sm uppercase mb-4 block">Logistics Suite V5</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
              Book Advanced <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Warehouse Space</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg leading-relaxed">
              Reserve enterprise-grade storage across UAE. Integrated with Airavat Trade Assurance for secure, milestone-based booking.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content: Warehouse Selection */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Warehouse className="w-6 h-6 text-orange-600" />
              Available Facilities
            </h2>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full px-4 py-1 text-xs text-slate-500 font-medium">
              Showing 2 results
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {warehouses.map((wh) => (
              <motion.div 
                key={wh.id}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedWarehouse(wh)}
                className={`cursor-pointer group relative overflow-hidden bg-white dark:bg-slate-900 border rounded-2xl p-6 transition-all duration-300 ${
                  selectedWarehouse?.id === wh.id 
                    ? 'border-orange-600 ring-4 ring-orange-600/10' 
                    : 'border-slate-200 dark:border-slate-800 hover:border-orange-400'
                }`}
              >
                <div className="h-48 w-full bg-slate-100 dark:bg-slate-800 rounded-xl mb-6 overflow-hidden">
                  <img 
                    src={wh.image} 
                    alt={wh.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{wh.name}</h3>
                    <div className="flex items-center text-sm text-slate-500 gap-1">
                      <MapPin className="w-3 h-3" />
                      {wh.city}, {wh.state}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 font-bold block mb-1">Capacity</span>
                      <span className="text-slate-900 dark:text-white font-semibold flex items-center gap-1">
                        <Layers className="w-3 h-3 text-orange-600" />
                        {wh.capacity} {wh.capacityUnit}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 font-bold block mb-1">Rate</span>
                      <span className="text-slate-900 dark:text-white font-semibold">
                        {wh.pricePerUnit} AED <span className="text-[10px] font-normal text-slate-500">/ {wh.capacityUnit} / Day</span>
                      </span>
                    </div>
                  </div>
                </div>

                {selectedWarehouse?.id === wh.id && (
                  <div className="absolute top-4 right-4 bg-orange-600 text-white rounded-full p-1 shadow-lg">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar: Booking Action */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden">
            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-orange-600 fill-orange-600" />
                Quick Booking
              </h3>
            </div>
            
            <div className="p-6 space-y-6">
              {selectedWarehouse ? (
                <>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase">Space Required ({selectedWarehouse.capacityUnit})</label>
                      <input 
                        type="number" 
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value))}
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-600 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase">Start Date</label>
                        <input 
                          type="date" 
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-2 text-sm outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase">End Date</label>
                        <input 
                          type="date" 
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-2 text-sm outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 dark:bg-orange-900/10 rounded-xl space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Total Calculation</span>
                      <span className="text-slate-900 dark:text-white font-mono font-bold">{calculateTotal().toLocaleString()} AED</span>
                    </div>
                    <div className="flex items-start gap-2 text-[10px] text-orange-700 dark:text-orange-400">
                      <ShieldCheck className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <span>Funds will be held in Airavat Escrow and released in 20/40/40 milestones.</span>
                    </div>
                  </div>

                  <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-600/20 transition-all flex items-center justify-center gap-2 group">
                    Initialize Booking
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </>
              ) : (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto">
                    <Warehouse className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-500 text-sm">Select a facility to continue booking process</p>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex justify-center gap-6">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">UAE Local</span>
                <img src="https://flagcdn.com/w20/ae.png" alt="UAE" />
              </div>
              <div className="border-r border-slate-200 dark:border-slate-800 h-8"></div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">Secured</span>
                <Clock className="w-4 h-4 text-orange-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
