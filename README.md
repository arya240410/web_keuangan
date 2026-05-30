# DuitKu 💸 — AI Financial Planner untuk Gen Z

> **DuitKu** adalah sebuah platform perencana keuangan pintar berbasis AI (AI-powered financial planner) yang dirancang khusus untuk Gen Z Indonesia. Mengubah cara mengelola uang dari yang tadinya membosankan dan rumit menjadi interaktif, santai, jujur, dan berenergi!

Aplikasi ini tidak memberikan saran formal yang kaku, melainkan bertindak sebagai teman dekat yang jujur (bahkan siap men-*roast* jika pengeluaran terlalu boros) namun tetap suportif dan memberikan aksi nyata yang realistis.

---

## 🚀 Dikembangkan Bersama AI Agent: Antigravity

Proyek ini dirancang, dikembangkan, dan dioptimalkan sepenuhnya secara otomatis menggunakan **Antigravity**, *agentic AI coding assistant* mutakhir yang dikembangkan oleh tim **Google DeepMind**. 

Melalui kolaborasi pair-programming cerdas, **Antigravity** berhasil:
- Mengimplementasikan seluruh komponen UI/UX yang dinamis dan berestetika premium.
- Merancang alur kalkulasi finansial real-time yang presisi dan mengintegrasikannya dengan state management **Zustand**.
- Menghubungkan platform dengan **OpenRouter API** menggunakan model `google/gemma-3-27b-it` melalui proksi server-side yang aman.
- Menyusun arsitektur deployment menggunakan **Docker Multi-stage Build** berukuran ultra-ringan (~120MB) dengan optimasi *Next.js Standalone Build*.

---

## ✨ Fitur Unggulan

### 1. Input Pemasukan Multi-Sumber 💰
Mendukung pencatatan pemasukan dari berbagai kategori (Gaji/Uang Saku, Freelance/Side Hustle, Beasiswa/Tunjangan, Lain-lain) secara instan dan dihitung secara real-time.

### 2. Pengeluaran Dinamis & Kategori Kustom 🛍️
Menyediakan kategori default (Makan, Transport, Kos, Hiburan, Belanja, Tagihan) dan kebebasan untuk menambah atau menghapus kategori kustom lengkap dengan nominal serta emoji yang diinginkan.

### 3. Financial Health Bar & Score 📈
Menghitung skor kesehatan keuangan (0-100) secara otomatis berdasarkan rasio tabungan (*saving rate*) dan defisit/surplus anggaran, lengkap dengan visualisasi progress bar gradasi warna interaktif.

### 4. AI Financial Advisor & Roast 🔥
Menggunakan model AI tercanggih (`google/gemma-3-27b-it`) untuk memberikan analisis finansial yang jujur, tajam, namun menghibur menggunakan gaya bahasa campur (Indo-Inggris Gen Z) yang natural.

### 5. Rencana Keuangan Personal (Structured Target Timeline) 📋
Memungkinkan pengguna memasukkan target keuangan masa depan (contoh: *"Beli laptop gaming 3 bulan lagi"*). AI akan merumuskan rencana tabungan bulanan terstruktur yang disajikan dalam bentuk timeline interaktif.

### 6. Quick Tips Cards 💡
Dilengkapi dengan kartu panduan finansial populer (seperti *Aturan 50/30/20*, pentingnya *Dana Darurat*, konsistensi mencatat keuangan, hingga investasi reksa dana mikro) dengan efek stagger animation yang cantik.

### 7. Premium UI/UX dengan Dark Theme 🌌
Didesain menggunakan palet warna gelap (*sleek dark mode*), *glassmorphism*, gradasi warna neon neon yang harmonis, tipografi modern (*Syne* & *DM Sans*), dan transisi halus menggunakan **Framer Motion**.

---

## 🛠️ Tech Stack

| Layer | Teknologi | Deskripsi |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Menggunakan Turbopack untuk performa developer server kilat. |
| **Language** | TypeScript | Menjamin keamanan tipe data di seluruh modul aplikasi. |
| **Styling** | Tailwind CSS v4 + Vanilla CSS | Konfigurasi visual modern dengan performa render optimal. |
| **Charts** | Recharts | Visualisasi interaktif Donut Chart & Bar Chart untuk alokasi dana. |
| **AI Integration** | OpenRouter API (`google/gemma-3-27b-it`) | Keamanan kunci API melalui proxy server-side Next.js `/api/analyze`. |
| **State** | Zustand | State management global yang ringan dan responsif. |
| **Animation** | Framer Motion | Animasi mikro, transisi step, dan interaksi visual premium. |
| **Icons** | Lucide React | Library ikon modern yang bersih dan konsisten. |

---

## 📁 Struktur Folder Proyek

```
arya-raditia/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout & font setup (Syne, DM Sans)
│   │   ├── page.tsx                # Halaman landing / redirect
│   │   ├── planner/
│   │   │   └── page.tsx            # Halaman utama interactive planner
│   │   └── api/
│   │       ├── analyze/
│   │       │   └── route.ts        # API Proxy untuk analisis keuangan AI
│   │       └── plan/
│   │           └── route.ts        # API Proxy untuk pembuatan timeline target AI
│   ├── components/
│   │   ├── layout/                 # Komponen layout & background effects
│   │   ├── planner/                # Form input pemasukan, pengeluaran & profil
│   │   ├── results/                # Health bar, AI advice card, charts, & quick tips
│   │   └── ui/                     # Komponen UI fundamental (Button, Input, Card, dll.)
│   ├── lib/
│   │   ├── calculations.ts         # Kalkulator skor kesehatan finansial
│   │   ├── formatters.ts           # Formatter Rupiah & angka
│   │   ├── prompts.ts              # Generator template prompt untuk AI
│   │   └── openrouter.ts           # Utilitas pemanggilan API OpenRouter
│   ├── store/
│   │   └── plannerStore.ts         # Global state store (Zustand)
│   ├── types/
│   │   └── planner.ts              # Definisi interface TypeScript
│   └── hooks/
│       ├── useAnalyze.ts           # Hook interaksi dengan API AI
│       └── useFinancialCalc.ts     # Hook kalkulator real-time
├── Dockerfile                      # Multi-stage Docker build file
├── docker-compose.yml              # Orkestrasi container Docker lokal
├── .dockerignore                   # Pengecualian konteks Docker build
├── package.json                    # Dependensi proyek
└── tsconfig.json                   # Konfigurasi TypeScript
```

---

## ⚙️ Cara Menjalankan Secara Lokal

### 1. Prasyarat
Pastikan Anda telah menginstal **Node.js (v20 atau lebih baru)** dan **npm**.

### 2. Kloning & Instalasi Dependensi
```bash
git clone <repository-url>
cd arya-raditia
npm install
```

### 3. Konfigurasi Environment Variables
Salin file contoh `.env.example` menjadi `.env.local` dan isi nilainya:
```bash
cp .env.example .env.local
```

Edit file `.env.local`:
```env
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxx # Isi dengan API Key OpenRouter Anda
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=DuitKu
```

### 4. Jalankan Development Server
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) pada browser Anda untuk melihat aplikasi berjalan.

### 5. Bangun Versi Produksi Secara Lokal
```bash
npm run build
npm run start
```

---

## 🐳 Deployment Menggunakan Docker

Aplikasi ini dilengkapi konfigurasi Docker yang sangat optimal menggunakan mode **Next.js Standalone Build** yang memangkas ukuran image dari >1GB menjadi hanya sekitar **~120MB**.

### Menjalankan dengan Docker Compose (Sangat Direkomendasikan)
Cara termudah untuk membangun dan menjalankan aplikasi di dalam container Docker lokal secara instan:

```bash
# Bangun dan jalankan container di background
docker compose up --build -d
```

Aplikasi akan otomatis menyusun image, menyalin file statis secara standalone, memuat variabel dari `.env.local`, dan dapat diakses langsung melalui:
👉 **[http://localhost:3000](http://localhost:3000)**

### Perintah Docker Manual
Jika Anda ingin membangun dan menjalankan container secara terpisah tanpa compose:

1. **Build Docker Image**:
   ```bash
   docker build -t duitku-app:latest .
   ```

2. **Run Docker Container**:
   ```bash
   docker run -p 3000:3000 --env-file .env.local --name duitku duitku-app:latest
   ```

---

## 🔒 Catatan Keamanan
- **API Key Keamanan**: Variabel rahasia `OPENROUTER_API_KEY` diproses sepenuhnya di server-side (`src/app/api/`) melalui route proxy. Ini menjamin token kunci Anda tidak akan pernah bocor ke sisi client (browser pengguna).
- **Docker Security**: Kontainer dijalankan di bawah user non-root (`nextjs`) menggunakan image berbasis minimal Alpine untuk mencegah celah eksploitasi keamanan pada kontainer.
