// src/components/ui/Badge.tsx
import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'danger' | 'warning' | 'neutral';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  className = '',
}) => {
  const baseStyle = 'inline-flex items-center gap-1.5 px-3 py-1 text-[10px] tracking-wider uppercase font-extrabold rounded-full border select-none';
  
  const variants = {
    primary: 'bg-accent-soft/40 text-accent-2 border-accent/20 shadow-[0_0_12px_rgba(124,110,255,0.1)]',
    success: 'bg-brand-green-soft/40 text-brand-green border-brand-green/20 shadow-[0_0_12px_rgba(61,214,140,0.1)]',
    danger: 'bg-brand-red-soft/40 text-brand-red border-brand-red/20 shadow-[0_0_12px_rgba(255,107,107,0.1)]',
    warning: 'bg-brand-yellow-soft/40 text-brand-yellow border-brand-yellow/20 shadow-[0_0_12px_rgba(255,209,102,0.1)]',
    neutral: 'bg-white/5 text-text-secondary border-white/10',
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
