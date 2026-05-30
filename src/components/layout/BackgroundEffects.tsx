// src/components/layout/BackgroundEffects.tsx
import React from 'react';

export const BackgroundEffects: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      
      {/* Top Left Neon Purple Orb */}
      <div className="absolute -top-[10%] -left-[10%] w-[55%] h-[55%] rounded-full bg-accent/15 blur-[140px] animate-pulse" style={{ animationDuration: '9s' }} />

      {/* Center Bottom Green Orb */}
      <div className="absolute -bottom-[15%] left-[25%] w-[50%] h-[50%] rounded-full bg-brand-green/8 blur-[150px] animate-pulse" style={{ animationDuration: '14s' }} />

      {/* Top Right Orange Orb */}
      <div className="absolute top-[15%] -right-[10%] w-[45%] h-[45%] rounded-full bg-brand-yellow/8 blur-[130px] animate-pulse" style={{ animationDuration: '11s' }} />

      {/* Center Subtle Aksen Pink/Accent-2 Orb */}
      <div className="absolute top-[40%] left-[45%] w-[30%] h-[30%] rounded-full bg-accent-2/5 blur-[120px] animate-pulse" style={{ animationDuration: '16s' }} />

      {/* Cyber Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      
      {/* Soft overlay gradient to hide grid on edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/10 via-transparent to-bg/90" />
      
    </div>
  );
};
