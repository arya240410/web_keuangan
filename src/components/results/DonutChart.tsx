// src/components/results/DonutChart.tsx
import React from 'react';
import { usePlannerStore } from '../../store/plannerStore';
import { Card } from '../ui/Card';
import { fmtIDR } from '../../lib/formatters';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export const DonutChart: React.FC = () => {
  const { expenses } = usePlannerStore();

  const chartData = expenses
    .filter((e) => e.amount > 0)
    .map((e) => ({
      name: `${e.icon || '💸'} ${e.category}`,
      value: e.amount,
    }));

  const COLORS = ['#7C6EFF', '#3DD68C', '#FFD166', '#FF6B6B', '#A898FF', '#00C49F', '#FF8042', '#FFBB28'];

  const hasData = chartData.length > 0;

  return (
    <Card className="bg-surface/50 border-white/[0.04] h-[380px] flex flex-col shadow-xl hover:border-accent/15 transition-all duration-300">
      <h3 className="font-syne font-extrabold text-lg text-white mb-6 tracking-tight">
        Alokasi Pengeluaran 🍩
      </h3>

      {hasData ? (
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="42%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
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
                itemStyle={{ color: '#F0EEF8' }}
                formatter={(val: any) => `Rp ${fmtIDR(Number(val) || 0)}`}
              />
              <Legend 
                verticalAlign="bottom" 
                height={60}
                iconType="circle"
                iconSize={8}
                wrapperStyle={{
                  fontSize: '11px',
                  fontFamily: 'DM Sans',
                  color: '#9A97B0',
                  paddingTop: '10px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
          <span className="text-4xl">🧘</span>
          <p className="text-sm font-semibold text-text-tertiary max-w-[240px]">
            Nggak ada data pengeluaran nih. Berarti lo 100% hemat alias nggak jajan sama sekali!
          </p>
        </div>
      )}
    </Card>
  );
};
