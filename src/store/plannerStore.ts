// src/store/plannerStore.ts
import { create } from 'zustand';
import { UserProfile, IncomeData, ExpenseItem, AnalysisResult } from '../types/planner';

export const DEFAULT_EXPENSE_CATEGORIES: ExpenseItem[] = [
  { id: '1', category: 'Makan & Minum', amount: 0, icon: '🍜' },
  { id: '2', category: 'Transport', amount: 0, icon: '🚗' },
  { id: '3', category: 'Kos / Kontrakan', amount: 0, icon: '🏠' },
  { id: '4', category: 'Hiburan', amount: 0, icon: '🎮' },
  { id: '5', category: 'Belanja', amount: 0, icon: '🛍️' },
  { id: '6', category: 'Tagihan & Langganan', amount: 0, icon: '📱' },
];

export interface PlannerState {
  step: number; // 1: Profile, 2: Income, 3: Expenses, 4: Results
  profile: UserProfile;
  income: IncomeData;
  expenses: ExpenseItem[];
  isLoading: boolean;
  loadingStep: string;
  analysisResult: AnalysisResult | null;
  error: string | null;
  
  // Actions
  setStep: (step: number) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  updateIncome: (income: Partial<Omit<IncomeData, 'total'>>) => void;
  addExpense: (category: string, amount: number, icon?: string) => void;
  removeExpense: (id: string) => void;
  updateExpenseAmount: (id: string, amount: number) => void;
  setIsLoading: (isLoading: boolean) => void;
  setLoadingStep: (loadingStep: string) => void;
  setAnalysisResult: (result: AnalysisResult | null) => void;
  setError: (error: string | null) => void;
  resetPlanner: () => void;
}

const initialProfile: UserProfile = {
  nama: '',
  status: 'mahasiswa',
  kota: '',
  target: '',
};

const initialIncome: IncomeData = {
  salary: 0,
  freelance: 0,
  scholarship: 0,
  other: 0,
  total: 0,
};

export const usePlannerStore = create<PlannerState>((set) => ({
  step: 1,
  profile: initialProfile,
  income: initialIncome,
  expenses: DEFAULT_EXPENSE_CATEGORIES,
  isLoading: false,
  loadingStep: '',
  analysisResult: null,
  error: null,
  
  setStep: (step) => set({ step }),
  
  updateProfile: (profileUpdates) => 
    set((state) => ({
      profile: { ...state.profile, ...profileUpdates }
    })),
    
  updateIncome: (incomeUpdates) =>
    set((state) => {
      const newIncome = { ...state.income, ...incomeUpdates };
      const total = 
        (newIncome.salary || 0) + 
        (newIncome.freelance || 0) + 
        (newIncome.scholarship || 0) + 
        (newIncome.other || 0);
      return {
        income: { ...newIncome, total }
      };
    }),
    
  addExpense: (category, amount, icon = '💸') =>
    set((state) => ({
      expenses: [
        ...state.expenses,
        {
          id: Math.random().toString(36).substring(2, 9),
          category,
          amount,
          icon,
        }
      ]
    })),
    
  removeExpense: (id) =>
    set((state) => ({
      expenses: state.expenses.filter((e) => e.id !== id)
    })),
    
  updateExpenseAmount: (id, amount) =>
    set((state) => ({
      expenses: state.expenses.map((e) => 
        e.id === id ? { ...e, amount: Math.max(0, amount) } : e
      )
    })),
    
  setIsLoading: (isLoading) => set({ isLoading }),
  
  setLoadingStep: (loadingStep) => set({ loadingStep }),
  
  setAnalysisResult: (analysisResult) => set({ analysisResult }),
  
  setError: (error) => set({ error }),
  
  resetPlanner: () => 
    set({
      step: 1,
      profile: initialProfile,
      income: initialIncome,
      expenses: DEFAULT_EXPENSE_CATEGORIES,
      isLoading: false,
      loadingStep: '',
      analysisResult: null,
      error: null,
    }),
}));
