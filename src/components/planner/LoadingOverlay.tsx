// src/components/planner/LoadingOverlay.tsx
import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export const LoadingOverlay: React.FC = () => {
  const { isLoading, loadingStep } = usePlannerStore();

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg/95 backdrop-blur-md select-none pointer-events-auto"
        >
          <div className="relative flex flex-col items-center max-w-sm px-6 text-center">
            
            {/* Pulsing Glowing Circle */}
            <div className="relative mb-8">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-accent/30 rounded-full blur-xl"
              />
              <div className="relative bg-gradient-to-r from-accent to-accent-2 p-5 rounded-3xl border border-white/20 shadow-[0_0_30px_rgba(124,110,255,0.4)]">
                <Sparkles className="w-8 h-8 text-brand-yellow animate-spin" style={{ animationDuration: '3s' }} />
              </div>
            </div>

            {/* Title */}
            <h3 className="font-syne font-extrabold text-xl text-white mb-2 tracking-tight">
              AI Sedang Bekerja... ✨
            </h3>

            {/* Cyber Terminal Box */}
            <div className="bg-black/60 border border-white/[0.06] p-4.5 rounded-2xl w-full max-w-sm text-left font-mono text-[11px] text-text-secondary shadow-2xl relative overflow-hidden backdrop-blur-xl mt-4">
              <div className="flex gap-1.5 mb-3 border-b border-white/[0.04] pb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-red/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-green/80" />
                <span className="text-[9px] text-text-tertiary ml-auto uppercase font-bold tracking-widest">duitku-core-ai v1.0</span>
              </div>
              <div className="flex flex-col gap-2 min-h-[60px]">
                <div className="text-text-tertiary flex gap-1 select-none">
                  <span>$</span>
                  <span>init_advisor_agent.sh</span>
                </div>
                <div className="text-brand-green flex gap-1.5 items-center select-none">
                  <span>✓</span>
                  <span>Koneksi AI Terjalin.</span>
                </div>
                <div className="text-white flex gap-1 items-start">
                  <span className="text-accent-2 shrink-0 animate-pulse select-none">❯</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={loadingStep}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      {loadingStep || 'Mengumpulkan data...'}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Progress indicators dots */}
            <div className="flex gap-1.5 mt-8 justify-center">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.4, 1, 0.4]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1,
                    delay: i * 0.2
                  }}
                  className="w-1.5 h-1.5 rounded-full bg-accent-2"
                />
              ))}
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
