// src/app/planner/page.tsx
'use client';

import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { BackgroundEffects } from '../../components/layout/BackgroundEffects';
import { Header } from '../../components/layout/Header';
import { StepIndicator } from '../../components/planner/StepIndicator';
import { ProfileForm } from '../../components/planner/ProfileForm';
import { IncomeForm } from '../../components/planner/IncomeForm';
import { ExpenseManager } from '../../components/planner/ExpenseManager';
import { ResultSection } from '../../components/results/ResultSection';
import { LoadingOverlay } from '../../components/planner/LoadingOverlay';
import { ErrorBanner } from '../../components/planner/ErrorBanner';
import { AnimatePresence } from 'framer-motion';

export default function PlannerPage() {
  const { step } = usePlannerStore();

  const renderActiveStep = () => {
    switch (step) {
      case 1:
        return <ProfileForm key="profile" />;
      case 2:
        return <IncomeForm key="income" />;
      case 3:
        return <ExpenseManager key="expenses" />;
      case 4:
        return <ResultSection key="results" />;
      default:
        return <ProfileForm key="profile" />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden bg-bg">
      {/* Dynamic radial gradient blobs in background */}
      <BackgroundEffects />

      {/* Glassmorphic Navigation Header */}
      <Header />

      {/* Main planner container */}
      <div className="flex-1 flex flex-col justify-start relative z-10 py-12">
        
        {/* Connection/AI error messages banner */}
        <ErrorBanner />

        {/* Step dots path indicator */}
        <StepIndicator />

        {/* Dynamic active step form block */}
        <div className="w-full flex-1 flex items-start justify-center">
          <AnimatePresence mode="wait">
            {renderActiveStep()}
          </AnimatePresence>
        </div>

      </div>

      {/* Screen-covering AI computation overlay screen */}
      <LoadingOverlay />
      
    </div>
  );
}
