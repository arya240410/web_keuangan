// src/components/planner/ExpenseManager.tsx
import React, { useState } from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { fmtIDR } from '../../lib/formatters';
import { useAnalyze } from '../../hooks/useAnalyze';
import {
  Trash2, Plus, Sparkles, ChevronLeft, AlertCircle,
  Utensils, Car, Home, Gamepad2, ShoppingBag, Smartphone,
  Dumbbell, Plane, GraduationCap, Pill, Star, Cat, Coffee,
  Wallet, type LucideIcon,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

// Icon picker list replacing the old emoji grid
const ICON_OPTIONS: { key: string; Icon: LucideIcon; label: string }[] = [
  { key: 'wallet', Icon: Wallet, label: 'Dompet' },
  { key: 'utensils', Icon: Utensils, label: 'Makan' },
  { key: 'car', Icon: Car, label: 'Transport' },
  { key: 'home', Icon: Home, label: 'Tempat Tinggal' },
  { key: 'gamepad2', Icon: Gamepad2, label: 'Hiburan' },
  { key: 'shopping-bag', Icon: ShoppingBag, label: 'Belanja' },
  { key: 'smartphone', Icon: Smartphone, label: 'Gadget' },
  { key: 'dumbbell', Icon: Dumbbell, label: 'Olahraga' },
  { key: 'plane', Icon: Plane, label: 'Liburan' },
  { key: 'graduation-cap', Icon: GraduationCap, label: 'Pendidikan' },
  { key: 'pill', Icon: Pill, label: 'Kesehatan' },
  { key: 'star', Icon: Star, label: 'Lain-lain' },
  { key: 'cat', Icon: Cat, label: 'Hewan' },
  { key: 'coffee', Icon: Coffee, label: 'Kopi' },
];

// Map icon key → component for rendering existing expense items
const ICON_MAP: Record<string, LucideIcon> = Object.fromEntries(
  ICON_OPTIONS.map(({ key, Icon }) => [key, Icon])
);

function ExpenseIcon({ iconKey }: { iconKey?: string }) {
  const Icon = (iconKey && ICON_MAP[iconKey]) ? ICON_MAP[iconKey] : Wallet;
  return <Icon className="w-5 h-5 text-accent-2" />;
}

export const ExpenseManager: React.FC = () => {
  const { expenses, income, addExpense, removeExpense, updateExpenseAmount, setStep } = usePlannerStore();
  const { analyze } = useAnalyze();
  
  // Custom Category State
  const [customName, setCustomName] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [customIcon, setCustomIcon] = useState('wallet');
  const [isAdding, setIsAdding] = useState(false);

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = income.total - totalExpense;

  const handleAmountChange = (id: string, value: string) => {
    const numeric = Number(value) || 0;
    updateExpenseAmount(id, numeric);
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    const amount = Number(customAmount) || 0;
    addExpense(customName, amount, customIcon);
    setCustomName('');
    setCustomAmount('');
    setCustomIcon('wallet');
    setIsAdding(false);
  };

  // Recharts data processing
  const chartData = expenses
    .filter((e) => e.amount > 0)
    .map((e) => ({
      name: e.category,
      value: e.amount,
    }));

  const COLORS = ['#7C6EFF', '#3DD68C', '#FFD166', '#FF6B6B', '#A898FF', '#00C49F', '#FF8042', '#FFBB28'];

  const hasExpenseData = chartData.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-5xl mx-auto px-4"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Card className="shadow-2xl bg-surface/90">
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h2 className="font-syne font-extrabold text-2xl text-white mb-1 flex items-center gap-2">
                  <Wallet className="w-6 h-6 text-accent-2" />
                  Catat Pengeluaranmu
                </h2>
                <p className="text-sm text-text-secondary">
                  Sesuaikan pos pengeluaran bulanan kamu atau tambah pos baru sesuai kebutuhan.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3.5 max-h-[380px] overflow-y-auto pr-2 scrollbar-thin">
              <AnimatePresence initial={false}>
                {expenses.map((expense) => (
                  <motion.div
                    key={expense.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-3 bg-white/[0.01] hover:bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] p-3 rounded-xl transition-all duration-300"
                  >
                    {/* Icon Tag */}
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-accent-soft/20 shrink-0">
                      <ExpenseIcon iconKey={expense.icon} />
                    </div>

                    {/* Category Label */}
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-semibold text-white block truncate">
                        {expense.category}
                      </span>
                    </div>

                    {/* Amount Input */}
                    <div className="relative w-36">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-text-tertiary select-none">
                        Rp
                      </span>
                      <input
                        type="number"
                        min="0"
                        placeholder="0"
                        value={expense.amount || ''}
                        onChange={(e) => handleAmountChange(expense.id, e.target.value)}
                        className="w-full bg-white/[0.02] text-text-primary text-sm font-bold border border-white/[0.05] focus:border-accent rounded-lg pl-9 pr-3 py-2 transition-all outline-none"
                      />
                    </div>

                    {/* Delete button */}
                    <button
                      type="button"
                      onClick={() => removeExpense(expense.id)}
                      className="p-2 rounded-lg text-text-tertiary hover:text-brand-red hover:bg-brand-red-soft/10 transition-all active:scale-95 cursor-pointer"
                      title="Hapus kategori"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Toggle Add Custom Category */}
            {!isAdding ? (
              <button
                type="button"
                onClick={() => setIsAdding(true)}
                className="mt-4 flex items-center justify-center gap-2 w-full py-4 border border-dashed border-white/[0.08] hover:border-accent hover:text-accent-2 text-text-secondary text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer hover:bg-white/[0.01]"
              >
                <Plus className="w-4 h-4" />
                Tambah Kategori Kustom
              </button>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleAddCustom}
                className="mt-4 p-5 border border-white/[0.05] bg-white/[0.01] rounded-2xl flex flex-col gap-4"
              >
                <div className="flex flex-col gap-4">
                  {/* Inputs Row */}
                  <div className="flex gap-3">
                    {/* Custom Name */}
                    <div className="flex-1 flex flex-col gap-1.5">
                      <label className="text-[10px] font-extrabold uppercase tracking-widest text-text-secondary select-none pl-1">Nama Kategori</label>
                      <input
                        type="text"
                        required
                        placeholder="Misal: Jajan Kopi, Skin Care, Gym"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        className="bg-white/[0.02] border border-white/[0.05] focus:border-accent text-text-primary rounded-xl px-4 py-3 text-sm transition-all outline-none"
                      />
                    </div>

                    {/* Custom Amount */}
                    <div className="w-36 flex flex-col gap-1.5">
                      <label className="text-[10px] font-extrabold uppercase tracking-widest text-text-secondary select-none pl-1">Jumlah (Rp)</label>
                      <input
                        type="number"
                        required
                        min="0"
                        placeholder="0"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="bg-white/[0.02] border border-white/[0.05] focus:border-accent text-text-primary rounded-xl px-4 py-3 text-sm transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* Lucide Icon selector grid (replaces emoji picker) */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-widest text-text-secondary select-none pl-1">Pilih Ikon</label>
                    <div className="flex flex-wrap gap-1.5 p-2 bg-white/[0.01] border border-white/[0.04] rounded-2xl max-w-full">
                      {ICON_OPTIONS.map(({ key, Icon, label }) => (
                        <button
                          key={key}
                          type="button"
                          title={label}
                          onClick={() => setCustomIcon(key)}
                          className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 active:scale-90 cursor-pointer ${
                            customIcon === key
                              ? 'bg-accent/20 border border-accent/40 scale-105 shadow-[0_0_12px_rgba(124,110,255,0.2)] text-accent-2'
                              : 'hover:bg-white/[0.04] border border-transparent text-text-secondary hover:text-white'
                          }`}
                        >
                          <Icon className="w-4.5 h-4.5" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 justify-end pt-2 border-t border-white/[0.04]">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsAdding(false)}
                  >
                    Batal
                  </Button>
                  <Button
                    type="submit"
                    variant="secondary"
                    size="sm"
                    className="flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Simpan Kategori
                  </Button>
                </div>
              </motion.form>
            )}

            {/* Back & Submit triggers */}
            <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setStep(2)}
                className="flex items-center gap-1.5 px-4"
              >
                <ChevronLeft className="w-4 h-4" />
                Kembali
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={analyze}
                disabled={income.total === 0}
                className="flex-1 group flex justify-center items-center gap-1.5 font-bold"
              >
                <Sparkles className="w-4 h-4 text-brand-yellow group-hover:rotate-12 transition-transform" />
                Mulai Analisis AI
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column: Interactive Charts Preview */}
        <div className="lg:col-span-5 flex flex-col gap-6 sticky top-24">
          {/* Real-time Summary Card */}
          <Card className="bg-surface/80 border border-border flex flex-col gap-4">
            <h3 className="font-syne font-extrabold text-lg text-white flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-accent-2" />
              Ringkasan Kas
            </h3>
            
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm font-semibold text-text-secondary">Pemasukan</span>
              <span className="text-sm font-bold text-white">Rp {fmtIDR(income.total)}</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm font-semibold text-text-secondary">Pengeluaran</span>
              <span className="text-sm font-bold text-brand-red">Rp {fmtIDR(totalExpense)}</span>
            </div>

            <div className={`flex justify-between items-center p-3 rounded-xl ${
              remaining >= 0 ? 'bg-brand-green-soft/10 text-brand-green border border-brand-green/20' : 'bg-brand-red-soft/10 text-brand-red border border-brand-red/20'
            }`}>
              <span className="text-sm font-bold">Sisa Saldo</span>
              <span className="text-base font-extrabold">
                {remaining >= 0 ? '+' : ''}Rp {fmtIDR(remaining)}
              </span>
            </div>

            {remaining < 0 && (
              <div className="flex items-start gap-2 text-xs font-semibold text-brand-red bg-brand-red-soft/20 border border-brand-red/25 p-3 rounded-xl">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Waduh, saldo lo minus bro! AI bakal ngasih lo sindiran pedes nanti. Rapiin pengeluaran lo!</span>
              </div>
            )}
          </Card>

          {/* Interactive Chart Preview */}
          <Card className="bg-surface/80 border border-border h-[280px] flex flex-col justify-center items-center relative">
            <span className="absolute top-4 left-6 font-syne font-extrabold text-sm text-text-secondary uppercase tracking-wider">
              Preview Alokasi
            </span>

            {hasExpenseData ? (
              <div className="w-full h-full flex justify-center items-center pt-6">
                <ResponsiveContainer width="100%" height="95%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#111118',
                        borderColor: 'rgba(255,255,255,0.07)',
                        borderRadius: '10px',
                        color: '#F0EEF8',
                        fontSize: '11px',
                        fontFamily: 'DM Sans'
                      }}
                      itemStyle={{ color: '#F0EEF8' }}
                      formatter={(val: unknown) => `Rp ${fmtIDR(Number(val) || 0)}`}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center gap-3 p-4">
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
                  <Utensils className="w-8 h-8 text-text-tertiary" />
                </div>
                <p className="text-xs font-semibold text-text-tertiary max-w-[200px]">
                  Isi angka pengeluaran di sebelah kiri untuk melihat diagram preview alokasi.
                </p>
              </div>
            )}
          </Card>
        </div>

      </div>
    </motion.div>
  );
};
