// src/types/planner.ts

export interface IncomeData {
  salary: number;       // Gaji / uang saku
  freelance: number;
  scholarship: number;  // Beasiswa / tunjangan
  other: number;
  total: number;        // computed
}

export interface ExpenseItem {
  id: string;
  category: string;
  amount: number;
  icon?: string;        // emoji opsional
}

export interface UserProfile {
  nama: string;
  status: 'pelajar' | 'mahasiswa' | 'fresh-graduate' | 'karyawan' | 'freelancer' | 'wirausaha';
  kota: string;
  target: string;       // goal finansial utama
}

export interface AnalyzePayload {
  profile: UserProfile;
  income: IncomeData;
  expenses: ExpenseItem[];
}

export interface AnalysisResult {
  aiAdvice: string;
  healthScore: number;   // 0–100
  savingPercent: number;
  balance: number;
  status: 'surplus' | 'deficit' | 'break-even';
  badge: {
    label: string;
    emoji: string;
    description: string;
  };
  financialPlan: FinancialPlan | null;
  isMock?: boolean;
}

export interface FinancialPlan {
  title: string;
  monthlyTarget: number;
  steps: Array<{ month: number; action: string; amount: number }>;
  tips: string[];
  warning: string | null;
}
