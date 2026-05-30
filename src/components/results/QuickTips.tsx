// src/components/results/QuickTips.tsx
import React from 'react';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';
import { PieChart, ShieldCheck, BookMarked, TrendingUp, Lightbulb, type LucideIcon } from 'lucide-react';

interface Tip {
  icon: LucideIcon;
  color: string;
  bgColor: string;
  borderColor: string;
  title: string;
  desc: string;
}

export const QUICK_TIPS: Tip[] = [
  {
    icon: PieChart,
    color: 'text-accent-2',
    bgColor: 'bg-accent-soft/30',
    borderColor: 'border-accent/20',
    title: 'Aturan 50/30/20',
    desc: 'Kebutuhan 50%, keinginan 30%, tabungan & investasi 20%. Tapi ini fleksibel — sesuaiin sama kondisi kamu.',
  },
  {
    icon: ShieldCheck,
    color: 'text-brand-green',
    bgColor: 'bg-brand-green-soft/30',
    borderColor: 'border-brand-green/20',
    title: 'Dana Darurat Dulu',
    desc: 'Sebelum investasi, kumpulkan 3–6× pengeluaran bulanan. Ini safety net kamu kalau ada yang nggak terduga.',
  },
  {
    icon: BookMarked,
    color: 'text-brand-yellow',
    bgColor: 'bg-brand-yellow-soft/30',
    borderColor: 'border-brand-yellow/20',
    title: 'Catat Setiap Hari',
    desc: 'Pakai DompetKu, Finansialku, atau Google Sheets. Nggak perlu ribet — yang penting konsisten.',
  },
  {
    icon: TrendingUp,
    color: 'text-brand-red',
    bgColor: 'bg-brand-red-soft/20',
    borderColor: 'border-brand-red/20',
    title: 'Mulai Investasi',
    desc: 'Reksa dana pasar uang bisa mulai dari Rp 10.000 di Bibit atau Ajaib. Nggak perlu nunggu banyak modal.',
  },
];

export const QuickTips: React.FC = () => {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 80 } },
  };

  return (
    <div className="w-full mb-8">
      <h3 className="font-syne font-extrabold text-lg text-white mb-6 flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-brand-yellow" />
        Tips Keuangan Gen Z
      </h3>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {QUICK_TIPS.map((tip, idx) => {
          const Icon = tip.icon;
          return (
            <motion.div key={idx} variants={itemVariants}>
              <Card hoverEffect className="bg-surface/50 border-white/[0.04] hover:border-accent-2/30 hover:shadow-[0_8px_32px_rgba(168,152,255,0.06)] h-full flex flex-col items-start gap-4 p-5">

                <div className={`${tip.bgColor} p-3 rounded-2xl border ${tip.borderColor} shadow-sm`}>
                  <Icon className={`w-6 h-6 ${tip.color}`} />
                </div>

                <div>
                  <h4 className="font-syne font-extrabold text-base text-white tracking-tight mb-1.5">
                    {tip.title}
                  </h4>
                  <p className="text-xs font-medium text-text-secondary leading-relaxed">
                    {tip.desc}
                  </p>
                </div>

              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
