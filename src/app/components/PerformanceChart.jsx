"use client";

import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from "recharts";

export default function PerformanceChart({ purchases }) {
  // Generate 30 days of projected data
  const chartData = Array.from({ length: 31 }, (_, i) => {
    const totalPrincipal = purchases.reduce((acc, p) => acc + parseFloat(p.amount), 0);
    const dailyYield = purchases.reduce((acc, p) => {
      const rates = { bots: 0.008, investments: 0.003, copytrades: 0.005, default: 0.004 };
      return acc + (parseFloat(p.amount) * (rates[p.itemType] || rates.default));
    }, 0);

    return {
      day: `Day ${i}`,
      equity: totalPrincipal + (dailyYield * i),
    };
  });

  return (
    <div className="h-[350px] w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis 
            dataKey="day" 
            stroke="#64748b" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
            interval={5}
          />
          <YAxis 
            stroke="#64748b" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
            tickFormatter={(val) => `$${val.toLocaleString()}`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
            itemStyle={{ color: '#60a5fa', fontSize: '10px' }}
          />
          <Area 
            type="monotone" 
            dataKey="equity" 
            stroke="#3b82f6" 
            strokeWidth={3}
            fill="url(#colorEquity)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}