// src/components/results/FinancialPlanCard.tsx
import React, { useState } from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { useAnalyze } from '../../hooks/useAnalyze';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { fmtIDR } from '../../lib/formatters';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Calendar, AlertTriangle, Lightbulb, Compass, Award, MessageCircle } from 'lucide-react';

export const FinancialPlanCard: React.FC = () => {
  const { analysisResult, profile } = usePlannerStore();
  const { generatePlan } = useAnalyze();

  const [customGoal, setCustomGoal] = useState(profile.target || '');
  const [duration, setDuration] = useState('3 bulan');
  const [isEditing, setIsEditing] = useState(false);

  if (!analysisResult) return null;

  const { financialPlan } = analysisResult;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoal.trim()) return;
    await generatePlan(customGoal, duration);
    setIsEditing(false);
  };

  const durationOptions = [
    { value: '1 bulan', label: '1 Bulan' },
    { value: '2 bulan', label: '2 Bulan' },
    { value: '3 bulan', label: '3 Bulan' },
    { value: '6 bulan', label: '6 Bulan' },
    { value: '12 bulan', label: '12 Bulan' },
  ];

  return (
    <Card className="bg-surface/50 border-white/[0.04] shadow-2xl relative overflow-hidden mb-8 hover:border-accent/10 transition-all duration-300">
      
      {/* Background Decorative Gradient Orb */}
      <div className="absolute top-0 left-[50%] -translate-x-1/2 w-48 h-48 filter blur-[80px] opacity-10 bg-accent rounded-full pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/[0.04]">
        
        {/* Header Title */}
        <div className="flex items-center gap-3">
          <div className="bg-brand-yellow-soft/40 p-2.5 rounded-xl border border-brand-yellow/20 shadow-md shadow-brand-yellow/5 text-brand-yellow">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] font-extrabold text-brand-yellow uppercase tracking-widest block">
              Fitur Lomba Eksklusif
            </span>
            <h3 className="font-syne font-extrabold text-lg text-white">
              Target Impian & Rencana Menabung
            </h3>
          </div>
        </div>

        {/* Edit Button */}
        {!isEditing && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="w-fit"
          >
            Sesuaikan Rencana
          </Button>
        )}
      </div>

      {/* Adjust Target Goal Form */}
      <AnimatePresence>
        {isEditing && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="mb-8 p-5 border border-white/[0.05] bg-white/[0.01] rounded-2xl flex flex-col gap-4"
          >
            <h4 className="font-syne font-bold text-sm text-white flex items-center gap-1.5">
              <Target className="w-4 h-4 text-accent-2" />
              Sesuaikan Target Impian Baru Kamu
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Target Baru"
                required
                placeholder="Misal: Beli PS5, Nabung Nikah, Liburan ke Bali"
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-extrabold uppercase tracking-widest text-text-secondary pl-1 select-none">
                  Durasi Nabung
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full bg-white/[0.02] border border-white/[0.05] text-text-primary rounded-xl px-4 py-3.5 text-sm outline-none cursor-pointer hover:bg-white/[0.04] transition-all"
                >
                  {durationOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-surface-2 text-text-primary">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 justify-end mt-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(false)}
              >
                Batal
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
              >
                Buat Ulang Rencana
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Rencana Timeline Display */}
      {financialPlan ? (
        <div className="flex flex-col gap-6">
          
          {/* Plan Header */}
          <div className="p-5 bg-white/[0.01] border border-white/[0.04] rounded-2xl flex items-center justify-between gap-4">
            <div>
              <span className="text-[9px] font-extrabold text-text-secondary uppercase tracking-widest block mb-0.5 select-none">
                Nama Rencana
              </span>
              <h4 className="font-syne font-extrabold text-base text-white tracking-tight">
                {financialPlan.title}
              </h4>
            </div>
            <div className="text-right">
              <span className="text-[9px] font-extrabold text-text-secondary uppercase tracking-widest block mb-0.5 select-none">
                Target Bulanan
              </span>
              <span className="font-syne font-extrabold text-lg text-accent-2 block drop-shadow-[0_0_10px_rgba(168,152,255,0.25)]">
                Rp {fmtIDR(financialPlan.monthlyTarget)}<span className="text-xs font-semibold text-text-tertiary">/bln</span>
              </span>
            </div>
          </div>

          {/* Alert Warnings if unrealistic */}
          {financialPlan.warning && (
            <div className="bg-brand-red-soft/10 border border-brand-red/20 rounded-2xl p-4 flex gap-3 text-xs font-semibold text-text-secondary shadow-sm">
              <AlertTriangle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <p className="leading-relaxed">{financialPlan.warning}</p>
            </div>
          )}

          {/* Step Timeline */}
          <div className="relative pl-7 border-l-2 border-dashed border-white/[0.06] flex flex-col gap-6 ml-3 my-2">
            {financialPlan.steps.map((stepItem, index) => (
              <div key={index} className="relative">
                
                {/* Timeline Circle Node (Quest checkpoint style) */}
                <div className="absolute -left-[39px] top-1.5 w-6 h-6 rounded-xl bg-bg border border-accent flex items-center justify-center z-10 shadow-[0_0_10px_rgba(124,110,255,0.2)] select-none">
                  <span className="text-[9px] font-black text-accent-2">{stepItem.month}</span>
                </div>

                <div className="bg-white/[0.01] hover:bg-white/[0.03] border border-white/[0.04] hover:border-accent/25 hover:shadow-[0_4px_20px_rgba(124,110,255,0.05)] rounded-2xl p-4.5 transition-all duration-300">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <Badge variant="primary" className="text-[9px] font-extrabold uppercase tracking-widest">
                      Bulan {stepItem.month}
                    </Badge>
                    <span className="text-sm font-bold text-brand-green">
                      + Rp {fmtIDR(stepItem.amount)}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-text-secondary leading-relaxed">
                    {stepItem.action}
                  </p>
                </div>

              </div>
            ))}
          </div>

          {/* Dynamic AI Tips block */}
          {financialPlan.tips && financialPlan.tips.length > 0 && (
            <div className="mt-2 bg-gradient-to-r from-brand-yellow-soft/5 to-transparent border border-brand-yellow/15 p-5 rounded-2xl flex flex-col gap-3">
              <h5 className="font-syne font-bold text-xs text-brand-yellow flex items-center gap-1.5 select-none">
                <Lightbulb className="w-4 h-4 text-brand-yellow animate-pulse" />
                Tips Sukses Meraih Goal
              </h5>
              <ul className="list-none pl-0 flex flex-col gap-2.5">
                {financialPlan.tips.map((tipItem, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs font-medium text-text-secondary leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow shrink-0 mt-1.5" />
                    <span>{tipItem}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      ) : (
        <div className="text-center p-8 flex flex-col items-center justify-center gap-3">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
            <MessageCircle className="w-10 h-10 text-text-tertiary" />
          </div>
          <h4 className="font-syne font-extrabold text-white text-base">Rencana Keuangan Kosong</h4>
          <p className="text-xs font-semibold text-text-tertiary max-w-[280px] leading-relaxed">
            Wah, lo nggak ngisi target finansial pas kenalan tadi ya. Klik tombol Sesuaikan Rencana di atas untuk bikin target baru!
          </p>
        </div>
      )}
    </Card>
  );
};
