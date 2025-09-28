"use client";

import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

interface SpendingChartProps {
  data: Array<{ name: string; amount: number }>;
}

const COLORS = [
  "#6366F1",
  "#EC4899",
  "#22C55E",
  "#F97316",
  "#14B8A6",
  "#8B5CF6",
  "#F59E0B",
  "#0EA5E9",
  "#EF4444",
  "#64748B",
];

export function SpendingChart({ data }: SpendingChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/70 text-sm text-slate-400">
        No expense data for this month yet.
      </div>
    );
  }

  return (
    <div className="h-72 w-full rounded-2xl border border-white/70 bg-white/80 p-4 shadow-inner shadow-indigo-500/5">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            innerRadius={50}
            paddingAngle={4}
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
