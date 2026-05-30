// src/app/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { BackgroundEffects } from '../components/layout/BackgroundEffects';
import { Header } from '../components/layout/Header';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Sparkles, TrendingUp, Compass, Target, HelpCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-bg">
      {/* Background neon blurry gradient blobs */}
      <BackgroundEffects />

      {/* Sticky header navigation */}
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-4 py-16 max-w-6xl mx-auto w-full">
        
        {/* Floating AI badge introduction */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <Badge variant="primary" className="py-1 px-4 text-xs font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(124,110,255,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-brand-yellow animate-pulse" />
            AI-Powered Financial Assistant
          </Badge>
        </motion.div>

        {/* Breathtaking Hero Typography */}
        <div className="text-center max-w-3xl flex flex-col gap-6 mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-syne font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.05]"
          >
            Atur Duit Santai,<br />
            Rencana Impian <span className="bg-gradient-to-r from-accent via-accent-2 to-brand-green bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(124,110,255,0.2)]">Tercapai.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg font-medium text-text-secondary leading-relaxed max-w-2xl mx-auto"
          >
            DuitKu adalah asisten keuangan pintar berbasis AI untuk Gen Z. Bukan aplikasi kaku yang bikin ngantuk — tapi temen ngobrol soal duit yang jujur, santai, dan solutif.
          </motion.p>
        </div>

        {/* Glowing Interactive CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-20"
        >
          <Link href="/planner" passHref>
            <Button
              variant="primary"
              size="lg"
              className="px-8 py-4 text-base font-extrabold shadow-[0_0_30px_rgba(124,110,255,0.4)] hover:shadow-[0_0_40px_rgba(124,110,255,0.6)] group flex items-center gap-2"
            >
              Mulai Rencanakan Keuanganmu
              <Sparkles className="w-5 h-5 text-brand-yellow group-hover:rotate-12 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Core Value Proposition Cards (Framer motion stagger effect) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-6">
          
          <Card hoverEffect className="flex flex-col gap-4 bg-surface/40 hover:bg-surface/60 transition-all border-border text-left">
            <div className="bg-accent-soft p-3 rounded-2xl border border-accent/20 w-fit text-accent-2">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-syne font-extrabold text-lg text-white mb-2 tracking-tight">
                Rencana Keuangan AI
              </h3>
              <p className="text-xs font-medium text-text-secondary leading-relaxed">
                Tulis target tabungan impianmu dan AI akan menyusun rencana tabungan bulanan terstruktur yang pas untuk kantongmu.
              </p>
            </div>
          </Card>

          <Card hoverEffect className="flex flex-col gap-4 bg-surface/40 hover:bg-surface/60 transition-all border-border text-left">
            <div className="bg-brand-red-soft p-3 rounded-2xl border border-brand-red/20 w-fit text-brand-red">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-syne font-extrabold text-lg text-white mb-2 tracking-tight">
                Sindiran Jujur & Kocak
              </h3>
              <p className="text-xs font-medium text-text-secondary leading-relaxed">
                Nggak ada ceramah membosankan. AI akan memberikan sindiran (roast) jujur tapi suportif kalau keuanganmu mulai lampu merah.
              </p>
            </div>
          </Card>

          <Card hoverEffect className="flex flex-col gap-4 bg-surface/40 hover:bg-surface/60 transition-all border-border text-left">
            <div className="bg-brand-green-soft p-3 rounded-2xl border border-brand-green/20 w-fit text-brand-green">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-syne font-extrabold text-lg text-white mb-2 tracking-tight">
                Infografis Real-Time
              </h3>
              <p className="text-xs font-medium text-text-secondary leading-relaxed">
                Visualisasikan pemasukan vs pengeluaranmu dalam bagan interaktif yang langsung dihitung otomatis setiap kali diubah.
              </p>
            </div>
          </Card>

        </div>

      </main>

      {/* Footer Branding */}
      <footer className="relative z-10 py-8 border-t border-border text-center bg-bg/85 backdrop-blur-md mt-16 select-none">
        <span className="text-xs font-semibold text-text-tertiary">
          DuitKu © 2026 • Dirancang untuk Gen Z Finansial Merdeka • Made with 💖
        </span>
      </footer>
    </div>
  );
}
