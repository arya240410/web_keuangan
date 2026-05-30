// src/lib/calculations.ts

export function calculateHealthScore(income: number, totalExpense: number): number {
  const balance = income - totalExpense;
  const savingPct = income > 0 ? (Math.max(0, balance) / income) * 100 : 0;
  
  // Base score from saving percentage (scaled up to max 100)
  // E.g. 30% savings = 60 pts base
  const baseScore = savingPct * 2;
  
  // Bonus points for surplus, penalty for deficit
  const bonus = balance > 0 ? 20 : (balance === 0 ? 0 : -30);
  
  return Math.min(100, Math.max(0, Math.round(baseScore + bonus)));
}

export function getHealthLabel(score: number): { label: string; color: string; emoji: string } {
  if (score >= 75) return { label: 'Finansial Sehat', color: 'green', emoji: 'green' };
  if (score >= 50) return { label: 'Lumayan Oke', color: 'yellow', emoji: 'yellow' };
  if (score >= 25) return { label: 'Perlu Dibenahi', color: 'orange', emoji: 'orange' };
  return { label: 'Darurat Finansial', color: 'red', emoji: 'red' };
}

export function getRoastLevel(score: number): string {
  if (score >= 85) {
    return 'Gokil! Keuangan lo kokoh banget bagaikan tameng Captain America. Pertahankan terus bos, otw kaya raya!';
  }
  if (score >= 70) {
    return 'Mantap jiwa! Keuangan lo udah di jalur yang bener. Pengeluaran terjaga, tabungan terjamin.';
  }
  if (score >= 50) {
    return 'Masih oke sih, tapi jujur ada beberapa jajan boba/kopi susu yang bisa lo kurangin biar tabungan makin tebel.';
  }
  if (score >= 25) {
    return 'Hmm, ini perlu action sekarang, bukan next month. Duit lo abis tipis banget, sisa saldo bikin ketar-ketir!';
  }
  return 'Bro/sis, ini udah lampu merah! Saldo ATM lo lagi menangis meronta-ronta. Kurangin check-out keranjang oren sekarang juga!';
}

export interface FinancialBadge {
  label: string;
  emoji: string;
  description: string;
  colorClass: string;
}

export function getFinancialBadge(score: number): FinancialBadge {
  if (score >= 85) {
    return {
      label: 'Juragan Muda',
      emoji: 'crown',
      description: 'Keuangan kokoh, rajin investasi, calon milyarder masa depan!',
      colorClass: 'from-emerald-500 to-green-400 text-green-950'
    };
  }
  if (score >= 70) {
    return {
      label: 'Sobat Cuan',
      emoji: 'trending-up',
      description: 'Pinter nyimpen duit, paham prioritas, anti-impulsif club!',
      colorClass: 'from-teal-500 to-cyan-400 text-cyan-950'
    };
  }
  if (score >= 50) {
    return {
      label: 'Masyarakat Aman',
      emoji: 'shield',
      description: 'Uang aman terkendali, tapi rentan tergoda promo gratis ongkir.',
      colorClass: 'from-yellow-500 to-amber-400 text-amber-950'
    };
  }
  if (score >= 25) {
    return {
      label: 'Sobat Pas-Pasan',
      emoji: 'wallet',
      description: 'Gaji cuma numpang lewat, bertahan hidup bagaikan pejuang tangguh.',
      colorClass: 'from-orange-500 to-amber-500 text-orange-950'
    };
  }
  return {
    label: 'Beban Keluarga',
    emoji: 'skull',
    description: 'Hobi jajan impulsif, gemar check-out barang nggak berguna. Tobat bro!',
    colorClass: 'from-red-500 to-rose-400 text-red-950'
  };
}
