// src/components/planner/StepIndicator.tsx
import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { motion } from 'framer-motion';
import { User, DollarSign, CreditCard } from 'lucide-react';

export const StepIndicator: React.FC = () => {
  const { step } = usePlannerStore();
  
  if (step > 3) return null; // Hide step indicator on results screen

  const steps = [
    { label: 'Profil', number: 1, icon: User },
    { label: 'Pemasukan', number: 2, icon: DollarSign },
    { label: 'Pengeluaran', number: 3, icon: CreditCard },
  ];

  return (
    <div className="w-full max-w-xl mx-auto mb-12 px-4 relative z-10">
      <div className="relative flex items-center justify-between bg-white/[0.02] border border-white/[0.04] p-4 rounded-3xl backdrop-blur-md">
        
        {/* Background connector line */}
        <div className="absolute top-1/2 left-8 right-8 h-[2px] bg-white/[0.04] -translate-y-1/2 z-0 rounded-full" />
        
        {/* Animated fill connector line */}
        <motion.div 
          className="absolute top-1/2 left-8 h-[2px] bg-gradient-to-r from-accent via-accent-2 to-brand-green -translate-y-1/2 z-0 rounded-full shadow-[0_0_8px_rgba(124,110,255,0.4)]"
          initial={{ width: '0%' }}
          animate={{ 
            width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' 
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Step Circles */}
        {steps.map((s) => {
          const Icon = s.icon;
          const isActive = step === s.number;
          const isCompleted = step > s.number;

          return (
            <div key={s.number} className="relative z-10 flex flex-col items-center gap-2">
              
              <motion.div
                className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                  isActive
                    ? 'bg-surface-2 border-accent text-accent-2 shadow-[0_0_20px_rgba(124,110,255,0.3)]'
                    : isCompleted
                    ? 'bg-gradient-to-br from-accent to-accent-2 border-white/10 text-white'
                    : 'bg-white/[0.02] border-white/[0.04] text-text-tertiary'
                }`}
                animate={{
                  scale: isActive ? 1.08 : 1.0,
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              >
                {isCompleted ? (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="font-bold text-xs"
                  >
                    ✓
                  </motion.span>
                ) : (
                  <Icon className="w-4.5 h-4.5" />
                )}
              </motion.div>

              <span className={`text-[9px] font-extrabold uppercase tracking-widest transition-colors duration-300 ${
                isActive 
                  ? 'text-accent-2' 
                  : isCompleted 
                  ? 'text-text-primary' 
                  : 'text-text-tertiary'
              }`}>
                {s.label}
              </span>
              
            </div>
          );
        })}

      </div>
    </div>
  );
};
