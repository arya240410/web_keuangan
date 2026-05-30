// src/lib/mockData.ts
import { AnalyzePayload, AnalysisResult, FinancialPlan } from '../types/planner';
import { calculateHealthScore, getFinancialBadge } from './calculations';
import { fmtIDR } from './formatters';

export function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function generateMockAnalysis(payload: AnalyzePayload): AnalysisResult {
  const { profile, income, expenses } = payload;
  const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
  const balance = income.total - totalExpense;
  const savingPct = income.total > 0 ? (Math.max(0, balance) / income.total) * 100 : 0;
  
  const score = calculateHealthScore(income.total, totalExpense);
  const badge = getFinancialBadge(score);
  
  // Find highest expense
  const sortedExpenses = [...expenses].sort((a, b) => b.amount - a.amount);
  const highestExpense = sortedExpenses[0];
  const highestExpenseName = highestExpense && highestExpense.amount > 0 ? highestExpense.category : 'Jajan';
  const highestExpenseAmt = highestExpense ? highestExpense.amount : 0;
  
  // Custom advice text based on score and profile
  let advice = '';
  
  if (score >= 85) {
    advice = `
Yo **${profile.nama}**! Gue salut banget sih sama lo. Sebagai **${profile.status}** di **${profile.kota}**, lo udah punya kedisiplinan keuangan yang gokil abis!

**1. Kondisi sekarang:** 
*Kondisi lo super stabil bin kokoh!* Dengan saving rate mencapai **${Math.round(savingPct)}%**, lo udah di atas rata-rata Gen Z sebaya lo yang biasanya gatal pengen check-out promo. Saldo bulanan lo surplus **Rp ${fmtIDR(balance)}**, ini beneran aset berharga.

**2. Yang bisa di-improve:**
Sebenarnya udah oke banget, tapi kalau dilihat-lihat, pos pengeluaran **${highestExpenseName}** lo yang mencapai **Rp ${fmtIDR(highestExpenseAmt)}** masih bisa diefisiensikan sedikit demi menambah porsi investasi pasif.

**3. Alokasi ideal buat lo:**
* **Tabungan/Investasi:** 40% (Gas terus!)
* **Kebutuhan Pokok:** 40% (Udah aman)
* **Keinginan/Lifestyle:** 20% (Sebagai reward diri sendiri)

**4. 3 aksi nyata bulan ini:**
* **Pindahkan surplus otomatis:** Taruh **Rp ${fmtIDR(balance * 0.5)}** langsung ke Reksa Dana Pasar Uang (RDPU) tiap awal bulan sebelum kegoda kepakai.
* **Review subskripsi:** Cek lagi langganan streaming atau aplikasi yang jarang lo pakai, mending dialokasikan ke pos tabungan target **"${profile.target}"** lo.
* **Diversifikasi instrumen:** Mulai lirik investasi yang sedikit lebih tinggi return-nya seperti SBN atau ETF saham karena profil risiko lo tergolong aman.

Jangan kasih kendor, lo udah ada di jalur tol menuju kebebasan finansial! 😎
    `.trim();
  } else if (score >= 70) {
    advice = `
Halo **${profile.nama}**, *overall* keuangan lo udah lumayan rapi nih buat ukuran **${profile.status}** di **${profile.kota}**!

**1. Kondisi sekarang:**
*Kondisi lo lumayan stabil dan sehat!* Surplus bulanan lo ada di angka **Rp ${fmtIDR(balance)}** dengan saving rate **${Math.round(savingPct)}%**. Ini modal yang bagus banget buat ngejar target **"${profile.target}"** lo tanpa perlu tersiksa lahir batin.

**2. Yang perlu diperbaiki:**
Pengeluaran **${highestExpenseName}** lo yang sebesar **Rp ${fmtIDR(highestExpenseAmt)}** agak dominan nih. Kadang tanpa sadar pengeluaran kecil tapi sering (micro-spending) kayak boba, kopi kekinian, atau ojek online yang jarak dekat justru yang bikin tabungan agak seret.

**3. Alokasi ideal buat lo:**
* **Kebutuhan Pokok:** 50%
* **Tabungan & Goal:** 25% (Ayo naikin dikit lagi!)
* **Lifestyle & Hiburan:** 25%

**4. 3 aksi nyata bulan ini:**
* **Set limit harian:** Buat batasan jajan harian maksimal Rp 50.000 untuk pengeluaran non-pokok.
* **Manfaatkan promo bijak:** Jangan beli barang cuma karena diskon, tapi beli karena lo emang butuh dan emang masuk budget.
* **Tabungan berjangka:** Bikin rekening khusus tanpa kartu debit untuk menyimpan dana target **"${profile.target}"** lo biar nggak gampang ditarik.

Lo udah di jalan yang bener, tinggal konsisten dikit lagi dan target lo bakal kecapai dengan mulus! 🚀
    `.trim();
  } else if (score >= 50) {
    advice = `
Halo **${profile.nama}**, keuangan lo sebenernya lumayan oke, tapi posisinya lagi di perbatasan nih! Sedikit lengah bisa langsung defisit.

**1. Kondisi sekarang:**
*Lumayan aman tapi rawan bocor alus!* Sisa uang lo bulan ini ada **Rp ${fmtIDR(balance)}** (sekitar **${Math.round(savingPct)}%** dari income). Sebagai **${profile.status}** yang tinggal di **${profile.kota}**, lo kudu ekstra waspada sama pengeluaran **${highestExpenseName}** yang memakan dana **Rp ${fmtIDR(highestExpenseAmt)}**.

**2. Yang perlu diperbaiki:**
Gue perhatiin ada ketimpangan di pengeluaran gaya hidup. Jajan impulsif pas lagi stres (retail therapy) sering jadi kambing hitam. Lo harus mulai membedakan mana kebutuhan darurat dan mana yang cuma sekadar keinginan sesaat.

**3. Alokasi ideal buat lo:**
* **Kebutuhan Pokok:** 55%
* **Tabungan/Dana Darurat:** 15% (Kudu disiplin!)
* **Lifestyle & Self-Reward:** 30%

**4. 3 aksi nyata bulan ini:**
* **Terapkan aturan 24 jam:** Kalau pengen beli barang non-pokok, tunggu 24 jam dulu. Kalau besoknya masih pengen banget, baru beli. Biasanya sih langsung mager.
* **Pisahkan rekening:** Pindahkan pos tabungan di awal bulan, jangan nunggu sisa uang di akhir bulan karena dijamin nggak bakal ada sisanya!
* **Catat pengeluaran mikro:** Catat setiap pengeluaran sekecil apa pun (parkir, biaya admin, jajan cilok) selama 2 minggu penuh untuk tahu bocor alusnya di mana.

Rencana target **"${profile.target}"** lo sangat mungkin dicapai, asal lo mau sedikit ngerem jajan boba demi masa depan yang tenang! 😉
    `.trim();
  } else if (score >= 25) {
    advice = `
Waduh **${profile.nama}**, jujur aja keuangan lo saat ini lagi dalam kondisi lampu kuning nih! Perlu tindakan darurat segera!

**1. Kondisi sekarang:**
*Kondisi lo agak kritis dan bikin ketar-ketir!* Sisa saldo setelah dikurangi pengeluaran tersisa **Rp ${fmtIDR(balance)}** saja. Pengeluaran **${highestExpenseName}** lo gila-gilaan bro, tembus **Rp ${fmtIDR(highestExpenseAmt)}**! Sebagai **${profile.status}** di **${profile.kota}**, lo kudu mulai sadar kalau gaya hidup lo udah melampaui kapasitas kantong.

**2. Yang perlu diperbaiki:**
Gaya hidup konsumtif dan kebiasaan 'frugal di medsos tapi hedon di real life' harus segera dibenahi. Lo banyak ngabisin duit di pos hiburan atau jajan impulsif untuk ngikutin tren pergaulan.

**3. Alokasi ideal buat lo:**
* **Kebutuhan Mutlak:** 65% (Fokus bertahan hidup)
* **Tabungan Penyelamat:** 10% (Dana darurat dulu)
* **Hiburan Terbatas:** 25% (Kudu diet ketat!)

**4. 3 aksi nyata bulan ini:**
* **Diet jajan/kopi kekinian:** Batasi nongkrong maksimal 1 kali seminggu, sisanya seduh kopi saset atau bawa botol minum sendiri.
* **Ganti transportasi/makan siang:** Bawa bekal dari rumah atau masak mie/telur sendiri. Kurangi pesan makanan via ojek online yang ongkir + biaya layanannya bikin tekor.
* **Hapus aplikasi e-commerce:** Uninstal sementara aplikasi belanja di HP lo biar nggak dapet notifikasi racun flash sale tengah malam.

Ayo bangkit! Mumpung belum telat, rapiin lagi dompet lo biar target **"${profile.target}"** lo nggak sekadar jadi mimpi di siang bolong! 💪
    `.trim();
  } else {
    advice = `
Aduh **${profile.nama}**... Gue ngeri banget liat angka merah ini! Keuangan lo saat ini bener-bener lagi kena musibah alias darurat nasional!

**1. Kondisi sekarang:**
*Status lo: DEFISIT alias BESAR PASAK DARIPADA TIANG!* Pengeluaran lo tembus **Rp ${fmtIDR(totalExpense)}** padahal income lo cuma **Rp ${fmtIDR(income.total)}**. Lo minus **Rp ${fmtIDR(Math.abs(balance))}** bulan ini! Sebagai **${profile.status}** di **${profile.kota}**, lo lagi gali lubang tutup lubang pakai paylater atau pinjol. Bahaya banget!

**2. Yang perlu diperbaiki:**
Semua pos pengeluaran lo kudu disensor! Terutama **${highestExpenseName}** yang tembus **Rp ${fmtIDR(highestExpenseAmt)}**. Lo kudu tobat jajan, tobat nongkrong mewah, dan stop pakai PayLater untuk konsumsi barang tidak produktif sekarang juga!

**3. Alokasi ideal darurat:**
* **Kebutuhan Pokok Mutlak:** 80% (Bayar kos, makan nasi tempe, kuota internet)
* **Bayar Utang/Defisit:** 20% (Prioritas melunasi minus)
* **Lifestyle:** 0% (Lupakan nongkrong mewah sampai keuangan lo surplus!)

**4. 3 aksi nyata bulan ini:**
* **Matikan semua fitur PayLater:** Jangan pernah sentuh limit paylater lagi. Kalau nggak ada uang cash, artinya lo nggak mampu beli. Titik.
* **Cari side-hustle darurat:** Sebagai **${profile.status}**, coba cari magang, freelance, atau jual barang bekas yang masih layak pakai untuk menutup defisit **Rp ${fmtIDR(Math.abs(balance))}** ini.
* **Buka obrolan jujur:** Kalau lo mahasiswa/pelajar, bicarakan baik-baik dengan orang tua/wali tentang kondisi darurat ini agar bisa dibantu menyusun ulang anggaran tanpa lari ke pinjol ilegal.

Ini alarm keras buat lo! Tobat sekarang sebelum terlambat, masa depan lo jauh lebih mahal daripada gengsi nongkrong semalam! 💀
    `.trim();
  }

  const result: AnalysisResult = {
    aiAdvice: advice,
    healthScore: score,
    savingPercent: Math.round(savingPct),
    balance: balance,
    status: balance > 0 ? 'surplus' : (balance === 0 ? 'break-even' : 'deficit'),
    badge: {
      label: badge.label,
      emoji: badge.emoji,
      description: badge.description
    },
    financialPlan: null // Will be generated if target and goals are set
  };

  return result;
}

export function generateMockFinancialPlan(payload: AnalyzePayload, goal: string, durationStr: string): FinancialPlan {
  const { profile, income, expenses } = payload;
  const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
  const balance = income.total - totalExpense;
  
  // Parse duration
  let duration = 3;
  const match = durationStr.match(/\d+/);
  if (match) {
    duration = parseInt(match[0]);
  }
  
  // Custom plan target calculation
  // Let's assume user needs to save some amount for their goal.
  // We can guess a realistic price for common goals:
  let estimatedCost = 3000000; // default 3 million
  const lowerGoal = goal.toLowerCase();
  
  if (lowerGoal.includes('laptop') || lowerGoal.includes('computer')) {
    estimatedCost = 8000000;
  } else if (lowerGoal.includes('hp') || lowerGoal.includes('iphone') || lowerGoal.includes('phone')) {
    estimatedCost = 6000000;
  } else if (lowerGoal.includes('motor') || lowerGoal.includes('vespa')) {
    estimatedCost = 20000000;
  } else if (lowerGoal.includes('liburan') || lowerGoal.includes('jalan') || lowerGoal.includes('travel')) {
    estimatedCost = 4000000;
  } else if (lowerGoal.includes('nikah') || lowerGoal.includes('kawin')) {
    estimatedCost = 50000000;
  } else if (lowerGoal.includes('investasi') || lowerGoal.includes('saham') || lowerGoal.includes('emas')) {
    estimatedCost = 1500000;
  }
  
  const monthlyTarget = Math.round(estimatedCost / duration);
  const isRealistic = balance >= monthlyTarget;
  
  const steps = [];
  for (let i = 1; i <= duration; i++) {
    let action = '';
    let amount = monthlyTarget;
    
    if (i === 1) {
      action = `Mulai bikin pos tabungan terpisah bernama "${goal}". Setor tabungan pertama sebesar Rp ${fmtIDR(amount)} dan kurangi makan di luar.`;
    } else if (i === duration) {
      action = `Sisa target terakhir Rp ${fmtIDR(amount)}. Cek semua tabungan lo, cairkan bunga/reksa dana, dan lo siap beli/mencapai "${goal}" lo!`;
    } else {
      // middle months
      const randomActions = [
        `Hemat pos pengeluaran non-pokok sebesar 15%, alokasikan Rp ${fmtIDR(amount)} ke tabungan.`,
        `Cari side hustle tambahan atau freelance ringan, tabungkan seluruh hasilnya sebesar Rp ${fmtIDR(amount)}.`,
        `Jual barang preloved yang sudah tidak terpakai, amankan Rp ${fmtIDR(amount)} masuk celengan.`,
        `Konsisten masak sendiri di rumah selama sebulan penuh, selamatkan uang Rp ${fmtIDR(amount)} dari gofood.`
      ];
      action = randomActions[i % randomActions.length];
    }
    
    steps.push({
      month: i,
      action,
      amount
    });
  }
  
  const warning = isRealistic 
    ? null 
    : `Peringatan: Target nabung Rp ${fmtIDR(monthlyTarget)}/bulan lo melebihi sisa uang lo saat ini (Rp ${fmtIDR(balance)}/bulan). Lo kudu nyari pemasukan tambahan minimal Rp ${fmtIDR(monthlyTarget - balance)}/bulan atau potong biaya nongkrong biar target tercapai!`;

  return {
    title: `Otw Beli ${goal.toUpperCase()} Bareng DuitKu! 🎯`,
    monthlyTarget,
    steps,
    tips: [
      `Gunakan fitur autodebet tabungan berjangka tepat pada hari lo dapet uang saku/gaji agar tidak khilaf belanja.`,
      `Simpan uang ini dalam bentuk emas digital atau Reksa Dana Pasar Uang (RDPU) di Bibit agar tidak mudah ditarik lewat ATM dan dapet bunga harian.`
    ],
    warning
  };
}
