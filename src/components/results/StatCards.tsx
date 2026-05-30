// src/components/results/StatCards.tsx
import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { Card } from '../ui/Card';
import { fmtIDR, fmtPercent } from '../../lib/formatters';
import { TrendingUp, TrendingDown, Landmark } from 'lucide-react';

export const StatCards: React.FC = () => {
  const { income, expenses } = usePlannerStore();

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const balance = income.total - totalExpense;
  const savingPct = income.total > 0 ? (Math.max(0, balance) / income.total) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
      
      {/* Total Income Card */}
      <Card hoverEffect className="bg-surface/50 border-white/[0.04] hover:border-brand-green/30 hover:shadow-[0_8px_32px_rgba(61,214,140,0.08)] flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-extrabold text-text-secondary uppercase tracking-widest">
              Total Pemasukan
            </span>
            <span className="font-syne font-black text-3xl text-white tracking-tight">
              Rp {fmtIDR(income.total)}
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-brand-green-soft/30 text-brand-green border border-brand-green/20 shadow-[0_0_15px_rgba(61,214,140,0.1)]">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-5 text-[11px] font-semibold text-brand-green bg-brand-green-soft/10 p-2.5 rounded-xl border border-brand-green/10">
          Pemasukan bulanan lo dari semua sumber.
        </div>
      </Card>

      {/* Total Expense Card */}
      <Card hoverEffect className="bg-surface/50 border-white/[0.04] hover:border-brand-red/30 hover:shadow-[0_8px_32px_rgba(255,107,107,0.08)] flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-extrabold text-text-secondary uppercase tracking-widest">
              Total Pengeluaran
            </span>
            <span className="font-syne font-black text-3xl text-white tracking-tight">
              Rp {fmtIDR(totalExpense)}
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-brand-red-soft/30 text-brand-red border border-brand-red/20 shadow-[0_0_15px_rgba(255,107,107,0.1)]">
            <TrendingDown className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-5 text-[11px] font-semibold text-brand-red bg-brand-red-soft/10 p-2.5 rounded-xl border border-brand-red/10">
          Memakan sebesar {income.total > 0 ? fmtPercent((totalExpense / income.total) * 100) : '0%'} dari total pendapatan lo.
        </div>
      </Card>

      {/* Savings Rate Card */}
      <Card hoverEffect className="bg-surface/50 border-white/[0.04] hover:border-accent/30 hover:shadow-[0_8px_32px_rgba(124,110,255,0.08)] flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-extrabold text-text-secondary uppercase tracking-widest">
              Sisa Saldo (Tabungan)
            </span>
            <span className={`font-syne font-black text-3xl tracking-tight ${
              balance >= 0 ? 'text-accent-2' : 'text-brand-red'
            }`}>
              {balance < 0 ? '-' : ''}Rp {fmtIDR(Math.abs(balance))}
            </span>
          </div>
          <div className={`p-3 rounded-2xl border ${
            balance >= 0 
              ? 'bg-accent-soft/30 text-accent-2 border-accent/20 shadow-[0_0_15px_rgba(124,110,255,0.1)]' 
              : 'bg-brand-red-soft/30 text-brand-red border-brand-red/20 shadow-[0_0_15px_rgba(255,107,107,0.1)]'
          }`}>
            <Landmark className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-5 text-[11px] font-semibold text-text-secondary flex justify-between items-center bg-white/[0.02] p-2.5 rounded-xl border border-white/[0.04]">
          <span>Saving Rate Potensial:</span>
          <span className={`font-extrabold text-xs ${balance >= 0 ? 'text-accent-2' : 'text-brand-red'}`}>
            {fmtPercent(savingPct)}
          </span>
        </div>
      </Card>

    </div>
  );
};
