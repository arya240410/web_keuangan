// src/app/api/analyze/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { generateMockAnalysis, delay } from '../../../lib/mockData';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    
    // Check if OpenRouter key exists
    const apiKey = process.env.OPENROUTER_API_KEY;
    
    if (!apiKey) {
      // Simulate network latency for mockup
      await delay(2000);
      const mockResult = generateMockAnalysis(payload);
      return NextResponse.json(mockResult);
    }
    
    // If apiKey is present, fetch from OpenRouter
    const { buildAnalysisPrompt } = await import('../../../lib/prompts');
    const prompt = buildAnalysisPrompt(payload);
    
    let response: Response | null = null;
    const retries = 3;
    const baseDelay = 1000;

    for (let i = 0; i < retries; i++) {
      try {
        response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
            'X-Title': 'DuitKu AI Financial Planner',
          },
          body: JSON.stringify({
            model: process.env.AI_MODEL || 'google/gemma-4-31b-it:free',
            messages: [{ role: 'user', content: prompt }],
            max_tokens: 1000,
            temperature: 0.75,
            stream: false,
          }),
        });

        if (response.status !== 429) {
          break;
        }

        console.warn(`[429 Rate Limit] OpenRouter padat. Retry ${i + 1}/${retries} dalam ${baseDelay * Math.pow(2, i)}ms...`);
      } catch (fetchErr) {
        console.error('Fetch error during attempt', i + 1, fetchErr);
      }

      if (i < retries - 1) {
        await delay(baseDelay * Math.pow(2, i));
      }
    }

    if (!response || !response.ok) {
      const status = response ? response.status : 500;
      console.warn(`OpenRouter API gagal dengan status ${status} setelah retries. Mengaktifkan fallback Mock AI lokal...`);
      const mockResult = generateMockAnalysis(payload);
      mockResult.isMock = true;
      return NextResponse.json(mockResult);
    }

    const data = await response.json();
    const aiText = data.choices[0].message.content;
    
    // Calculate values server side or compute them
    const { calculateHealthScore, getFinancialBadge } = await import('../../../lib/calculations');
    const totalExpense = payload.expenses.reduce((s: number, e: { amount: number }) => s + e.amount, 0);
    const balance = payload.income.total - totalExpense;
    const savingPct = payload.income.total > 0 ? (Math.max(0, balance) / payload.income.total) * 100 : 0;
    
    const score = calculateHealthScore(payload.income.total, totalExpense);
    const badge = getFinancialBadge(score);
    
    return NextResponse.json({
      aiAdvice: aiText,
      healthScore: score,
      savingPercent: Math.round(savingPct),
      balance: balance,
      status: balance > 0 ? 'surplus' : (balance === 0 ? 'break-even' : 'deficit'),
      badge: {
        label: badge.label,
        emoji: badge.emoji,
        description: badge.description
      },
      financialPlan: null
    });
  } catch (error: any) {
    console.error('API Analyze Error:', error);
    return NextResponse.json(
      { error: 'Gagal menganalisis keuangan: ' + (error.message || error) },
      { status: 500 }
    );
  }
}
