// src/components/results/HealthBar.tsx
import React, { useState } from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { Card } from '../ui/Card';
import { getHealthLabel, getRoastLevel, getFinancialBadge } from '../../lib/calculations';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame, ShieldAlert, Award,
  Crown, TrendingUp, Shield, Wallet, Skull,
  CheckCircle2, AlertCircle, AlertTriangle, XCircle,
  type LucideIcon,
} from 'lucide-react';

// Map badge emoji key → Lucide icon
const BADGE_ICON_MAP: Record<string, LucideIcon> = {
  crown: Crown,
  'trending-up': TrendingUp,
  shield: Shield,
  wallet: Wallet,
  skull: Skull,
};

// Map health color key → Lucide icon
const HEALTH_ICON_MAP: Record<string, LucideIcon> = {
  green: CheckCircle2,
  yellow: AlertCircle,
  orange: AlertTriangle,
  red: XCircle,
};

export const HealthBar: React.FC = () => {
  const { analysisResult } = usePlannerStore();
  const [showRoast, setShowRoast] = useState(false);

  if (!analysisResult) return null;

  const { healthScore } = analysisResult;
  const labelInfo = getHealthLabel(healthScore);
  const badgeInfo = getFinancialBadge(healthScore);
  const roastText = getRoastLevel(healthScore);

  const BadgeIcon = BADGE_ICON_MAP[badgeInfo.emoji] ?? Award;
  const HealthIcon = HEALTH_ICON_MAP[labelInfo.emoji] ?? CheckCircle2;

  // Gradient based on score range
  const getGradient = () => {
    if (healthScore >= 75) return 'from-emerald-500 to-green-400 shadow-[0_0_20px_rgba(61,214,140,0.35)]';
    if (healthScore >= 50) return 'from-yellow-400 to-amber-300 shadow-[0_0_20px_rgba(255,209,102,0.35)]';
    if (healthScore >= 25) return 'from-orange-500 to-amber-500 shadow-[0_0_20px_rgba(249,115,22,0.35)]';
    return 'from-red-600 to-rose-400 shadow-[0_0_20px_rgba(255,107,107,0.35)]';
  };

  const getHealthIconColor = () => {
    if (healthScore >= 75) return 'text-brand-green';
    if (healthScore >= 50) return 'text-brand-yellow';
    if (healthScore >= 25) return 'text-orange-400';
    return 'text-brand-red';
  };

  return (
    <Card className="bg-surface/80 border-border mb-8 shadow-2xl relative overflow-hidden">
      
      {/* Background radial highlight */}
      <div className={`absolute top-0 right-0 w-32 h-32 rounded-full filter blur-[70px] opacity-10 bg-gradient-to-br ${
        healthScore >= 75 ? 'from-green-500' : healthScore >= 50 ? 'from-yellow-500' : 'from-red-500'
      }`} />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Column: Health Score Metrics */}
        <div className="md:col-span-7 flex flex-col gap-5">
          <div>
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider block mb-1">
              Financial Health Score
            </span>
            <div className="flex items-baseline gap-3">
              <span className="font-syne font-black text-6xl text-white tracking-tighter">
                {healthScore}
              </span>
              <span className="text-sm font-bold text-text-secondary">/ 100</span>
              <span className="text-sm font-extrabold text-white flex items-center gap-1.5 ml-2">
                <HealthIcon className={`w-4 h-4 ${getHealthIconColor()}`} />
                {labelInfo.label}
              </span>
            </div>
          </div>

          {/* Glowing Animated Progress Bar */}
          <div className="w-full">
            <div className="h-4 w-full bg-surface-3 rounded-full overflow-hidden p-0.5 border border-white/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${healthScore}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-full rounded-full bg-gradient-to-r ${getGradient()}`}
              />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-text-tertiary uppercase tracking-wider mt-2.5 px-0.5">
              <span>Darurat (0)</span>
              <span>Waspada (50)</span>
              <span>Sehat (100)</span>
            </div>
          </div>

          {/* Interactive "Roast Me!" Action */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setShowRoast(!showRoast)}
              className="w-fit flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-red/10 hover:bg-brand-red text-brand-red hover:text-white border border-brand-red/20 text-[10px] font-extrabold uppercase tracking-widest hover:shadow-[0_4px_20px_rgba(255,107,107,0.25)] transition-all active:scale-95 duration-300 cursor-pointer"
            >
              <Flame className="w-4 h-4" />
              {showRoast ? 'Sembunyikan Sindiran' : 'Sindir Keuangan Gue!'}
            </button>

            <AnimatePresence>
              {showRoast && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="bg-brand-red-soft/10 border border-brand-red/20 rounded-2xl p-4.5 flex gap-3.5 text-xs font-semibold text-text-secondary shadow-lg relative overflow-hidden max-w-xl"
                >
                  <div className="bg-brand-red/10 p-2.5 rounded-xl border border-brand-red/30 h-fit text-brand-red shrink-0 select-none">
                    <ShieldAlert className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-brand-red block mb-1 flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      ROAST DARI DUIT AI
                    </span>
                    <p className="leading-relaxed text-white font-medium italic">"{roastText}"</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: Custom Badge */}
        <div className="md:col-span-5">
          <div className="bg-surface-2/40 border border-border rounded-2xl p-5 flex flex-col items-center text-center shadow-lg relative overflow-hidden group hover:border-accent-2/20 transition-all duration-300">
            {/* Background grid or shapes */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

            <div className="bg-surface p-3.5 rounded-2xl border border-border mb-3.5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
              <BadgeIcon className="w-10 h-10 text-accent-2" />
            </div>

            <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest block mb-1">
              Gelar Finansial
            </span>
            
            <h3 className="font-syne font-extrabold text-2xl text-white tracking-tight mb-2 flex items-center gap-1.5 justify-center">
              <Award className="w-5 h-5 text-accent-2 animate-bounce" />
              {badgeInfo.label}
            </h3>

            <p className="text-xs font-medium text-text-secondary max-w-[200px] leading-relaxed">
              {badgeInfo.description}
            </p>
          </div>
        </div>

      </div>
    </Card>
  );
};
