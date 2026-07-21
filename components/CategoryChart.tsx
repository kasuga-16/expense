"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Expense } from "@/lib/types";
import { CATEGORY_META } from "@/lib/categories";
import { formatCurrency } from "@/lib/utils";

interface CategoryChartProps {
  expenses: Expense[];
}

export default function CategoryChart({ expenses }: CategoryChartProps) {
  const totals = new Map<string, number>();
  for (const e of expenses) {
    totals.set(e.category, (totals.get(e.category) || 0) + e.amount);
  }
  const data = Array.from(totals.entries())
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);

  if (data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center text-sm text-ink-faint">
        No spending to break down yet.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={Math.max(220, data.length * 44)}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 24, left: 4, bottom: 4 }}
        barCategoryGap={14}
      >
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="category"
          tickLine={false}
          axisLine={false}
          width={110}
          tick={{ fill: "#465049", fontSize: 12.5, fontFamily: "var(--font-body)" }}
        />
        <Tooltip
          cursor={{ fill: "rgba(31,111,84,0.06)" }}
          formatter={(value: number) => formatCurrency(value)}
          contentStyle={{
            borderRadius: 8,
            border: "1px solid #DDD8C8",
            fontSize: 12.5,
            fontFamily: "var(--font-body)",
          }}
        />
        <Bar dataKey="total" radius={[0, 6, 6, 0]} maxBarSize={22}>
          {data.map((entry) => (
            <Cell
              key={entry.category}
              fill={CATEGORY_META[entry.category as keyof typeof CATEGORY_META].color}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
