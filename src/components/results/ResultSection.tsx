// src/components/results/ResultSection.tsx
import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { StatCards } from './StatCards';
import { HealthBar } from './HealthBar';
import { DonutChart } from './DonutChart';
import { BarChart } from './BarChart';
import { AIAdviceCard } from './AIAdviceCard';
import { FinancialPlanCard } from './FinancialPlanCard';
import { QuickTips } from './QuickTips';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { RotateCcw, Share2, Award, LayoutDashboard, AlertTriangle } from 'lucide-react';

export const ResultSection: React.FC = () => {
  const { resetPlanner, profile, analysisResult } = usePlannerStore();

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Hasil Finansial DuitKu AI',
        text: `Gue barusan nyoba DuitKu AI Financial Planner buat ngatur impian gue: ${profile.target}! Kece abis, cobain juga kuy!`,
        url: window.location.origin
      }).catch(console.error);
    } else {
      // Fallback
      alert('Link disalin! Share hasil keren ini ke grup WhatsApp atau Twitter temen-temen lo!');
      navigator.clipboard.writeText(window.location.origin);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-6xl mx-auto px-4 pb-20"
    >
      
      {/* Title Header */}
      <div className="mb-8 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-accent-2 uppercase tracking-widest block mb-1">
            Analisis Selesai
          </span>
          <h2 className="font-syne font-black text-3xl md:text-4xl text-white tracking-tight flex items-center gap-3">
            <LayoutDashboard className="w-8 h-8 text-accent-2" />
            Dashboard Keuanganmu
          </h2>
        </div>

        {/* Header Action Buttons */}
        <div className="flex gap-2.5 justify-center">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="flex items-center gap-1.5 font-bold"
          >
            <Share2 className="w-4 h-4" />
            Bagikan
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              if (window.confirm('Ciusan mau hitung ulang dari awal?')) {
                resetPlanner();
              }
            }}
            className="flex items-center gap-1.5 font-bold"
          >
            <RotateCcw className="w-4 h-4" />
            Hitung Ulang
          </Button>
        </div>
      </div>

      {/* 429 Fail-safe Fallback Banner */}
      {analysisResult?.isMock && (
        <div className="mb-6 bg-brand-yellow-soft/10 border border-brand-yellow/30 p-4 rounded-2xl flex items-start gap-3 shadow-md animate-fadeIn">
          <AlertTriangle className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-brand-yellow uppercase tracking-wider mb-0.5">
              Mode Fallback Cerdas (AI Overloaded)
            </h4>
            <p className="text-xs font-semibold text-text-secondary leading-relaxed">
              Server AI gratisan sedang sibuk (Rate Limit 429). Kami menampilkan simulasi analisis cerdas lokal secara offline agar demo dan presentasi aplikasi Anda tetap berjalan dengan lancar tanpa hambatan!
            </p>
          </div>
        </div>
      )}

      {/* 1. Stat overview cards */}
      <StatCards />

      {/* 2. Health score bar & custom badge */}
      <HealthBar />

      {/* 3. Recharts grids side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <DonutChart />
        <BarChart />
      </div>

      {/* 4. Structured goal personal saving roadmap timeline */}
      <FinancialPlanCard />

      {/* 5. Detailed AI text review comments */}
      <AIAdviceCard />

      {/* 6. Stagger educational advice card lists */}
      <QuickTips />

      {/* Final Reset Footer CTA */}
      <div className="mt-12 text-center flex flex-col items-center justify-center gap-4 bg-surface-2/20 border border-border rounded-3xl p-8 max-w-xl mx-auto backdrop-blur-md">
        <Award className="w-10 h-10 text-brand-yellow animate-bounce" />
        <h4 className="font-syne font-extrabold text-white text-lg tracking-tight">
          Yuk Rencanakan Impian Lo Yang Lain!
        </h4>
        <p className="text-xs font-semibold text-text-secondary leading-relaxed max-w-sm">
          Keuangan lo fleksibel, impian lo dinamis. Silakan hitung ulang budget lo kapan saja secara gratis di DuitKu.
        </p>
        <Button
          type="button"
          variant="primary"
          onClick={resetPlanner}
          className="flex items-center gap-1.5 font-bold"
        >
          <RotateCcw className="w-4 h-4" />
          Mulai Planner Baru
        </Button>
      </div>

    </motion.div>
  );
};
