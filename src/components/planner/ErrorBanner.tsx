// src/components/planner/ErrorBanner.tsx
import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

export const ErrorBanner: React.FC = () => {
  const { error, setError } = usePlannerStore();

  return (
    <AnimatePresence>
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="w-full max-w-xl mx-auto mb-6 px-4"
        >
          <div className="bg-brand-red-soft/20 border border-brand-red/35 rounded-2xl p-4 flex items-start gap-3 relative shadow-[0_4px_20px_rgba(255,107,107,0.1)]">
            <AlertTriangle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
            
            <div className="flex-1 min-w-0 pr-6">
              <h4 className="text-sm font-bold text-white mb-0.5">
                Waduh, Ada Masalah! 😭
              </h4>
              <p className="text-xs font-semibold text-text-secondary leading-relaxed">
                {error}
              </p>
            </div>

            <button
              onClick={() => setError(null)}
              className="absolute top-3 right-3 p-1 rounded-lg text-text-tertiary hover:text-white hover:bg-white/5 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
