// src/components/planner/ProfileForm.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { usePlannerStore } from '../../store/plannerStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';
import { User, MapPin, Target, ChevronRight, BookOpen, GraduationCap, Briefcase, UserCheck, Laptop, Rocket } from 'lucide-react';

const profileSchema = z.object({
  nama: z.string().min(2, 'Nama minimal kudu 2 karakter ya bro/sis!'),
  status: z.enum(['pelajar', 'mahasiswa', 'fresh-graduate', 'karyawan', 'freelancer', 'wirausaha']),
  kota: z.string().min(2, 'Isi kota tempat tinggal lo saat ini.'),
  target: z.string().min(3, 'Tulis target impian lo (misal: Beli Laptop, Jalan-jalan, Tabungan Darurat)'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export const ProfileForm: React.FC = () => {
  const { profile, updateProfile, setStep } = usePlannerStore();
  
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: profile,
  });

  const selectedStatus = watch('status');

  React.useEffect(() => {
    register('status');
  }, [register]);

  const onSubmit = (data: ProfileFormValues) => {
    updateProfile(data);
    setStep(2); // Go to Step 2 (Income)
  };

  const statusOptions = [
    { value: 'pelajar', label: 'Pelajar', desc: 'SMP/SMA', icon: BookOpen },
    { value: 'mahasiswa', label: 'Mahasiswa', desc: 'Kuliah', icon: GraduationCap },
    { value: 'fresh-graduate', label: 'Fresh Graduate', desc: 'Cari Kerja', icon: Briefcase },
    { value: 'karyawan', label: 'Karyawan', desc: 'Kerja Tetap', icon: UserCheck },
    { value: 'freelancer', label: 'Freelancer', desc: 'Projekan', icon: Laptop },
    { value: 'wirausaha', label: 'Wirausaha', desc: 'Buka Bisnis', icon: Rocket },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-xl mx-auto px-4"
    >
      <Card className="shadow-2xl bg-surface/90">
        <div className="mb-6">
          <h2 className="font-syne font-extrabold text-2xl text-white mb-1.5">
            Kenalan Dulu Yuk!
          </h2>
          <p className="text-sm text-text-secondary">
            Biar DuitKu bisa kasih tips yang relevan sesuai profil dan kota tinggal kamu saat ini.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          
          {/* Name */}
          <Input
            label="Nama Lengkap / Panggilan"
            placeholder="Siapa nih nama lo?"
            icon={<User className="w-4 h-4" />}
            error={errors.nama?.message}
            {...register('nama')}
          />

          {/* Status (Interactive Grid Select) */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-extrabold uppercase tracking-widest text-text-secondary pl-1 select-none">
              Kesibukan / Status Saat Ini
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {statusOptions.map((opt) => {
                const IconComponent = opt.icon;
                const isSelected = selectedStatus === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setValue('status', opt.value, { shouldValidate: true })}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all duration-300 active:scale-[0.97] cursor-pointer ${
                      isSelected
                        ? 'bg-accent-soft/20 border-accent text-white shadow-[0_4px_20px_rgba(124,110,255,0.15)]'
                        : 'bg-white/[0.01] border-white/[0.04] text-text-secondary hover:border-white/[0.1] hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className={`p-2 rounded-xl border mb-2 transition-all duration-300 ${
                      isSelected 
                        ? 'bg-accent/25 border-accent text-accent-2' 
                        : 'bg-white/[0.02] border-white/[0.04] text-text-tertiary'
                    }`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-white block">{opt.label}</span>
                    <span className="text-[9px] font-bold text-text-tertiary block mt-0.5 uppercase tracking-wider">{opt.desc}</span>
                  </button>
                );
              })}
            </div>
            {errors.status?.message && (
              <span className="text-xs font-semibold text-brand-red select-none animate-fadeIn pl-1">
                {errors.status.message}
              </span>
            )}
          </div>

          {/* City */}
          <Input
            label="Kota Domisili"
            placeholder="Tinggal di kota mana?"
            icon={<MapPin className="w-4 h-4" />}
            error={errors.kota?.message}
            {...register('kota')}
          />

          {/* Goal/Target */}
          <Input
            label="Target Finansial Terdekat"
            placeholder="Misal: Beli Laptop Baru, Konser Coldplay, Dana Darurat"
            icon={<Target className="w-4 h-4" />}
            error={errors.target?.message}
            {...register('target')}
          />

          {/* Submit */}
          <Button 
            type="submit" 
            variant="primary" 
            fullWidth 
            className="mt-2 group flex justify-center items-center gap-1.5"
          >
            Lanjut Isi Pemasukan
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>

        </form>
      </Card>
    </motion.div>
  );
};
