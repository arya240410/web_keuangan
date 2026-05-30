// src/app/api/plan/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { generateMockFinancialPlan, delay } from '../../../lib/mockData';

export async function POST(req: NextRequest) {
  try {
    const { payload, goal, duration } = await req.json();
    
    // Check if OpenRouter key exists
    const apiKey = process.env.OPENROUTER_API_KEY;
    
    if (!apiKey) {
      // Simulate network latency for mockup
      await delay(1500);
      const mockResult = generateMockFinancialPlan(payload, goal, duration);
      return NextResponse.json(mockResult);
    }
    
    // If apiKey is present, fetch from OpenRouter
    const { buildPlanPrompt } = await import('../../../lib/prompts');
    const prompt = buildPlanPrompt(payload, goal, duration);
    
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
            temperature: 0.7,
            stream: false,
          }),
        });

        if (response.status !== 429) {
          break;
        }

        console.warn(`[429 Rate Limit] OpenRouter padat (Plan). Retry ${i + 1}/${retries} dalam ${baseDelay * Math.pow(2, i)}ms...`);
      } catch (fetchErr) {
        console.error('Fetch plan error during attempt', i + 1, fetchErr);
      }

      if (i < retries - 1) {
        await delay(baseDelay * Math.pow(2, i));
      }
    }

    if (!response || !response.ok) {
      const status = response ? response.status : 500;
      console.warn(`OpenRouter Plan API gagal dengan status ${status} setelah retries. Mengaktifkan fallback Mock Plan lokal...`);
      const fallbackPlan = generateMockFinancialPlan(payload, goal, duration);
      return NextResponse.json(fallbackPlan);
    }

    const data = await response.json();
    const aiText = data.choices[0].message.content.trim();
    
    // Attempt to parse AI text as JSON. AI sometimes wraps JSON in markdown backticks, we should clean them.
    let cleanedText = aiText;
    if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.replace(/^```json\s*/, '').replace(/```$/, '').trim();
    }
    
    try {
      const parsedPlan = JSON.parse(cleanedText);
      return NextResponse.json(parsedPlan);
    } catch (parseError) {
      console.warn('Gagal memproses JSON dari AI, beralih ke Mock Fallback. Raw AI response:', aiText);
      // Fallback if parsing fails
      const fallbackPlan = generateMockFinancialPlan(payload, goal, duration);
      return NextResponse.json(fallbackPlan);
    }
  } catch (error: any) {
    console.error('API Plan Error:', error);
    return NextResponse.json(
      { error: 'Gagal membuat rencana keuangan: ' + (error.message || error) },
      { status: 500 }
    );
  }
}
