// src/components/results/AIAdviceCard.tsx
import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { Card } from '../ui/Card';
import { Sparkles, MessageSquare } from 'lucide-react';

export const AIAdviceCard: React.FC = () => {
  const { analysisResult } = usePlannerStore();

  if (!analysisResult) return null;

  const { aiAdvice } = analysisResult;

  // Simple and highly effective markdown-like text parser
  const renderAdviceContent = (text: string) => {
    if (!text) return null;

    const paragraphs = text.split('\n\n');

    return paragraphs.map((para, paraIdx) => {
      // Split by line to identify lists
      const lines = para.split('\n');
      const isList = lines.every((line) => line.trim().startsWith('*') || line.trim().startsWith('-'));

      if (isList) {
        return (
          <ul key={paraIdx} className="list-none pl-0 flex flex-col gap-2 my-4 animate-fadeIn">
            {lines.map((line, lineIdx) => {
              const cleanedLine = line.replace(/^[\s*-]+/, '').trim();
              return (
                <li key={lineIdx} className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-2 shrink-0 mt-2" />
                  <span dangerouslySetInnerHTML={{ __html: parseBoldText(cleanedLine) }} />
                </li>
              );
            })}
          </ul>
        );
      }

      return (
        <p
          key={paraIdx}
          className="text-sm text-text-secondary leading-relaxed mb-4 animate-fadeIn"
          dangerouslySetInnerHTML={{ __html: parseBoldText(para) }}
        />
      );
    });
  };

  // Helper to replace **text** with <strong class="text-white font-extrabold">text</strong>
  const parseBoldText = (rawText: string) => {
    const boldPattern = /\*\*(.*?)\*\*/g;
    return rawText.replace(boldPattern, '<strong class="text-white font-bold">$1</strong>');
  };

  return (
    <Card className="bg-surface/50 border-white/[0.04] shadow-2xl relative overflow-hidden mb-8 hover:border-accent/10 transition-all duration-300">
      {/* Top Gradient Glow Border Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent-2 to-brand-green" />
      
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-accent-soft/30 p-2.5 rounded-xl border border-accent/20 shadow-md shadow-accent/5 text-accent-2">
          <MessageSquare className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[9px] font-extrabold text-accent-2 uppercase tracking-widest block select-none">
            Asisten Keuangan AI
          </span>
          <h3 className="font-syne font-extrabold text-lg text-white">
            Analisis "Duit" Buat Kamu
          </h3>
        </div>
      </div>

      <div className="bg-white/[0.01] border border-white/[0.04] p-5 rounded-2xl relative">
        <div className="absolute -top-3.5 -left-3.5 bg-gradient-to-r from-accent to-accent-2 px-2.5 py-1 rounded-xl border border-white/10 shadow-lg text-[9px] font-extrabold uppercase tracking-widest text-white flex items-center gap-1 select-none animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
          AI Teranalisis
        </div>
        
        <div className="pt-2">
          {renderAdviceContent(aiAdvice)}
        </div>
      </div>
    </Card>
  );
};
