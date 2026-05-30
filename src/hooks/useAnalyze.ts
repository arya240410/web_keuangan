// src/hooks/useAnalyze.ts
import { usePlannerStore } from '../store/plannerStore';
import { AnalyzePayload, AnalysisResult, FinancialPlan } from '../types/planner';

const LOADING_MESSAGES = [
  'AI lagi ngitung keuangan kamu... 🧮',
  'Lagi analisis pola pengeluaran... 🔍',
  'Nyusun rencana yang pas buat kamu... 📋',
  'Hampir selesai nih! ✨',
];

export function useAnalyze() {
  const {
    profile,
    income,
    expenses,
    setIsLoading,
    setLoadingStep,
    setAnalysisResult,
    setError,
    setStep,
  } = usePlannerStore();

  const analyze = async () => {
    setIsLoading(true);
    setError(null);
    
    // Cycle loading messages sequentially
    let messageIndex = 0;
    setLoadingStep(LOADING_MESSAGES[0]);
    const messageInterval = setInterval(() => {
      messageIndex = (messageIndex + 1) % LOADING_MESSAGES.length;
      setLoadingStep(LOADING_MESSAGES[messageIndex]);
    }, 600);

    try {
      const payload: AnalyzePayload = {
        profile,
        income,
        expenses,
      };

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Server error occurred during analysis');
      }

      const result = (await res.json()) as AnalysisResult;
      
      // Auto-generate initial plan if a target exists
      if (profile.target) {
        setLoadingStep('Lagi nyusun target impian kamu... 🎯');
        const planRes = await fetch('/api/plan', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            payload,
            goal: profile.target,
            duration: '3 bulan', // Default duration
          }),
        });

        if (planRes.ok) {
          const planResult = (await planRes.json()) as FinancialPlan;
          result.financialPlan = planResult;
        }
      }

      setAnalysisResult(result);
      setStep(4); // Advance to results step
    } catch (err: any) {
      console.error('Analysis failed:', err);
      setError(err.message || 'Gagal tersambung ke server AI. Coba cek koneksi internet lo.');
    } finally {
      clearInterval(messageInterval);
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  const generatePlan = async (goal: string, duration: string) => {
    setIsLoading(true);
    setError(null);
    setLoadingStep('AI lagi nyusun strategi finansial personal... 🎯');

    try {
      const payload: AnalyzePayload = {
        profile,
        income,
        expenses,
      };

      const res = await fetch('/api/plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          payload,
          goal,
          duration,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Server error occurred during plan generation');
      }

      const planResult = (await res.json()) as FinancialPlan;
      
      // Retrieve existing analysis result and update it with new plan
      const currentResult = usePlannerStore.getState().analysisResult;
      if (currentResult) {
        setAnalysisResult({
          ...currentResult,
          financialPlan: planResult,
        });
      }
    } catch (err: any) {
      console.error('Plan generation failed:', err);
      setError(err.message || 'Gagal membuat rencana tabungan. Coba lagi.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  return {
    analyze,
    generatePlan,
  };
}
