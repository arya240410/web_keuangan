// src/components/ui/Button.tsx
import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyle = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none focus:outline-none select-none';
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent via-accent-2 to-accent text-white shadow-[0_4px_20px_rgba(124,110,255,0.25)] hover:shadow-[0_4px_30px_rgba(124,110,255,0.45)] hover:-translate-y-[1px] hover:brightness-110 border border-white/10 active:translate-y-0',
    secondary: 'bg-white/[0.04] hover:bg-white/[0.08] text-text-primary border border-white/[0.06] hover:border-white/[0.12]',
    outline: 'bg-transparent border border-white/[0.08] hover:border-accent hover:text-accent-2 text-text-secondary',
    ghost: 'bg-transparent hover:bg-white/[0.04] text-text-secondary hover:text-text-primary',
    danger: 'bg-gradient-to-r from-brand-red to-rose-500 text-white shadow-[0_4px_15px_rgba(255,107,107,0.2)] hover:shadow-[0_4px_25px_rgba(255,107,107,0.4)] hover:-translate-y-[1px] hover:brightness-110 border border-white/5 active:translate-y-0',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs font-semibold rounded-lg',
    md: 'px-5 py-2.5 text-sm font-semibold',
    lg: 'px-8 py-4 text-base font-extrabold rounded-2xl',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
