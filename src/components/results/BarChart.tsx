// src/components/results/BarChart.tsx
import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { Card } from '../ui/Card';
import { fmtIDR } from '../../lib/formatters';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const BarChart: React.FC = () => {
  const { income, expenses } = usePlannerStore();

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const balance = income.total - totalExpense;

  const chartData = [
    { name: 'Pemasukan', amount: income.total, color: '#3DD68C' },
    { name: 'Pengeluaran', amount: totalExpense, color: '#FF6B6B' },
    { name: 'Tabungan', amount: Math.max(0, balance), color: '#7C6EFF' },
  ];

  return (
    <Card className="bg-surface/50 border-white/[0.04] h-[380px] flex flex-col shadow-xl hover:border-accent/15 transition-all duration-300">
      <h3 className="font-syne font-extrabold text-lg text-white mb-6 tracking-tight">
        Perbandingan Kas 📊
      </h3>
 
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -10, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#5C5A70"
              fontSize={11}
              fontFamily="DM Sans"
              tickLine={false}
            />
            <YAxis 
              stroke="#5C5A70"
              fontSize={10}
              fontFamily="DM Sans"
              tickLine={false}
              axisLine={false}
              tickFormatter={(val: number) => {
                if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
                if (val >= 1000) return `${(val / 1000).toFixed(0)}k`;
                return val.toString();
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F0F16',
                borderColor: 'rgba(255,255,255,0.06)',
                borderRadius: '16px',
                color: '#F0EEF8',
                fontSize: '12px',
                fontFamily: 'DM Sans',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                backdropFilter: 'blur(10px)',
              }}
              cursor={{ fill: 'rgba(255,255,255,0.02)' }}
              itemStyle={{ color: '#F0EEF8' }}
              formatter={(val: any) => `Rp ${fmtIDR(Number(val) || 0)}`}
            />
            <Bar 
              dataKey="amount" 
              radius={[10, 10, 0, 0]}
              maxBarSize={45}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
