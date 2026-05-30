// src/components/planner/IncomeForm.tsx
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { usePlannerStore } from '../../store/plannerStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';
import { fmtIDR } from '../../lib/formatters';
import { Wallet, Briefcase, GraduationCap, PlusCircle, ChevronRight, ChevronLeft } from 'lucide-react';

interface IncomeFormValues {
  salary: number;
  freelance: number;
  scholarship: number;
  other: number;
}

export const IncomeForm: React.FC = () => {
  const { income, updateIncome, setStep } = usePlannerStore();

  const {
    register,
    handleSubmit,
    watch,
  } = useForm<IncomeFormValues>({
    defaultValues: {
      salary: income.salary || 0,
      freelance: income.freelance || 0,
      scholarship: income.scholarship || 0,
      other: income.other || 0,
    },
  });

  const watchedValues = watch();

  // Compute total real-time
  const total = 
    (Number(watchedValues.salary) || 0) +
    (Number(watchedValues.freelance) || 0) +
    (Number(watchedValues.scholarship) || 0) +
    (Number(watchedValues.other) || 0);

  useEffect(() => {
    // Sync to store in background for real-time computations
    updateIncome({
      salary: Number(watchedValues.salary) || 0,
      freelance: Number(watchedValues.freelance) || 0,
      scholarship: Number(watchedValues.scholarship) || 0,
      other: Number(watchedValues.other) || 0,
    });
  }, [watchedValues.salary, watchedValues.freelance, watchedValues.scholarship, watchedValues.other, updateIncome]);

  const onSubmit = () => {
    setStep(3); // Go to Step 3 (Expenses)
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-xl mx-auto px-4"
    >
      <Card className="shadow-2xl bg-surface/90">
        <div className="mb-6">
          <h2 className="font-syne font-extrabold text-2xl text-white mb-1.5">
            Berapa Pemasukanmu?
          </h2>
          <p className="text-sm text-text-secondary">
            Masukkan semua pemasukan bersih bulanan kamu. Boleh diisi 0 jika memang tidak ada pos tersebut.
          </p>
        </div>

        {/* Real-time Total Display */}
        <div className="relative bg-gradient-to-br from-accent-soft/20 via-accent/5 to-transparent border border-accent/20 rounded-2xl p-6 mb-8 text-center overflow-hidden shadow-[0_8px_25px_rgba(124,110,255,0.08)]">
          <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent-2 block mb-1.5 select-none">
            Total Pemasukan Bulanan
          </span>
          <span className="font-syne font-black text-4xl text-white tracking-tight block drop-shadow-[0_0_20px_rgba(124,110,255,0.45)]">
            Rp {fmtIDR(total)}
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Salary / Pocket money */}
            <Input
              label="Gaji Tetap / Uang Saku Ortu"
              type="number"
              min="0"
              placeholder="0"
              icon={<Wallet className="w-4 h-4" />}
              {...register('salary', { valueAsNumber: true })}
            />

            {/* Freelance / Side Hustle */}
            <Input
              label="Freelance / Kerja Sampingan"
              type="number"
              min="0"
              placeholder="0"
              icon={<Briefcase className="w-4 h-4" />}
              {...register('freelance', { valueAsNumber: true })}
            />

            {/* Scholarship */}
            <Input
              label="Beasiswa / Tunjangan"
              type="number"
              min="0"
              placeholder="0"
              icon={<GraduationCap className="w-4 h-4" />}
              {...register('scholarship', { valueAsNumber: true })}
            />

            {/* Other */}
            <Input
              label="Lain-lain / Jual Barang"
              type="number"
              min="0"
              placeholder="0"
              icon={<PlusCircle className="w-4 h-4" />}
              {...register('other', { valueAsNumber: true })}
            />
          </div>

          {/* Buttons Navigation */}
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/[0.04]">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setStep(1)}
              className="flex items-center gap-1.5 px-4"
            >
              <ChevronLeft className="w-4 h-4" />
              Kembali
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="flex-1 group flex justify-center items-center gap-1.5 font-bold"
            >
              Lanjut Ke Pengeluaran
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

        </form>
      </Card>
    </motion.div>
  );
};
