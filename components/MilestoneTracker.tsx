'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Circle, 
  Truck, 
  Package, 
  CreditCard,
  AlertCircle
} from 'lucide-react';

interface MilestoneProps {
  status: 'PENDING' | 'PAID' | 'RELEASED' | 'CANCELLED';
  currentStep: number; // 1, 2, 3
  amount: number;
  orderId: string;
}

const milestones = [
  { id: 1, title: 'Advance Payment', percentage: '20%', icon: CreditCard, trigger: 'Initial Booking' },
  { id: 2, title: 'Dispatch Release', percentage: '40%', icon: Package, trigger: 'Shipment Picked' },
  { id: 3, title: 'Delivery Final', percentage: '40%', icon: Truck, trigger: 'Delivered' },
];

export const MilestoneTracker: React.FC<MilestoneProps> = ({ status, currentStep, amount, orderId }) => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 overflow-hidden relative">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Trade Assurance Milestones</h3>
          <p className="text-sm text-slate-500">Order ID: {orderId}</p>
        </div>
        <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
          status === 'RELEASED' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
        }`}>
          {status}
        </div>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 dark:bg-slate-800 -translate-y-1/2 z-0"></div>
        <motion.div 
          initial={{ width: '0%' }}
          animate={{ width: `${((currentStep - 1) / (milestones.length - 1)) * 100}%` }}
          className="absolute top-1/2 left-0 h-0.5 bg-orange-600 -translate-y-1/2 z-0"
        ></motion.div>

        <div className="flex justify-between relative z-10">
          {milestones.map((m, idx) => {
            const isCompleted = currentStep > m.id;
            const isActive = currentStep === m.id;
            const Icon = m.icon;

            return (
              <div key={m.id} className="flex flex-col items-center text-center max-w-[120px]">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 border-2 ${
                    isCompleted 
                      ? 'bg-orange-600 border-orange-600 text-white' 
                      : isActive 
                        ? 'bg-white dark:bg-slate-950 border-orange-600 text-orange-600 shadow-xl shadow-orange-600/20' 
                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                </motion.div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-orange-600 uppercase">{m.percentage}</span>
                  <h4 className={`text-sm font-bold ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
                    {m.title}
                  </h4>
                  <p className="text-[10px] text-slate-400">{m.trigger}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-10 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center gap-4 border border-slate-100 dark:border-slate-800">
        <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg">
          <AlertCircle className="w-5 h-5 text-orange-600" />
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          The <span className="font-bold text-slate-900 dark:text-white">{(amount * 0.4).toLocaleString()} AED</span> release for Stage 2 is waiting for the carrier to trigger the <span className="underline decoration-orange-400">SHIPMENT_PICKED</span> event.
        </p>
      </div>
    </div>
  );
};
