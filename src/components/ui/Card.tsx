// src/components/ui/Card.tsx
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  hoverEffect?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverEffect = false,
  className = '',
  onClick,
}) => {
  const baseStyle = 'bg-surface-2/40 backdrop-blur-2xl border border-white/[0.05] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300';
  const hoverStyle = hoverEffect 
    ? 'hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_12px_30px_rgba(124,110,255,0.12)] cursor-pointer' 
    : '';

  return (
    <div 
      className={`${baseStyle} ${hoverStyle} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
