// src/components/ui/Input.tsx
import React, { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = '', ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-2">
        {label && (
          <label className="text-[10px] font-extrabold uppercase tracking-widest text-text-secondary select-none pl-1">
            {label}
          </label>
        )}
        <div className="relative flex items-center group w-full">
          {icon && (
            <div className="absolute left-4 text-text-tertiary select-none group-focus-within:text-accent-2 transition-colors duration-300">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`w-full bg-white/[0.02] hover:bg-white/[0.04] focus:bg-white/[0.03] text-text-primary placeholder:text-text-tertiary border ${
              error ? 'border-brand-red focus:border-brand-red focus:shadow-[0_0_20px_rgba(255,107,107,0.12)]' : 'border-white/[0.05] hover:border-white/[0.1] focus:border-accent focus:shadow-[0_0_20px_rgba(124,110,255,0.12)]'
            } rounded-xl px-4 py-3.5 text-sm transition-all duration-300 outline-none ${
              icon ? 'pl-11' : ''
            } ${className}`}
            {...props}
          />
        </div>
        {error && (
          <span className="text-xs font-semibold text-brand-red select-none animate-fadeIn pl-1">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
