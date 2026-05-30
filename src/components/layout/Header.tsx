// src/components/layout/Header.tsx
import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { RefreshCw, Coins } from 'lucide-react';

export const Header: React.FC = () => {
  const { step, resetPlanner } = usePlannerStore();

  const progressPct = step === 1 ? 25 : step === 2 ? 50 : step === 3 ? 75 : 100;

  return (
    <header className="sticky top-0 z-50 w-full bg-bg/80 backdrop-blur-xl border-b border-white/[0.04] transition-all duration-300 shadow-lg shadow-black/20">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between relative">
        
        {/* Logo */}
        <div 
          onClick={resetPlanner} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="bg-accent-soft/35 p-2 rounded-xl border border-accent/15 group-hover:scale-105 group-hover:border-accent group-hover:bg-accent/20 transition-all duration-300 shadow-[0_0_15px_rgba(124,110,255,0.1)]">
            <Coins className="w-5 h-5 text-accent-2" />
          </div>
          <span className="font-syne font-extrabold text-xl tracking-tight text-white group-hover:text-accent-2 transition-colors duration-300">
            Duit<span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">Ku</span>
          </span>
        </div>

        {/* Reset button shown in forms/dashboard */}
        {step > 1 && (
          <button
            onClick={() => {
              if (window.confirm('Ciusan mau reset semua data planner kamu?')) {
                resetPlanner();
              }
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.05] text-[10px] text-text-secondary hover:text-white hover:bg-white/[0.08] hover:border-white/[0.1] hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 font-extrabold uppercase tracking-widest active:scale-95 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Data
          </button>
        )}
      </div>

      {/* Futuristic step progress line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/[0.03] overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-accent via-accent-2 to-brand-green transition-all duration-500 ease-out shadow-[0_0_8px_rgba(124,110,255,0.5)]"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </header>
  );
};
