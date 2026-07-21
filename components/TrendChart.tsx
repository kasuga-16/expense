"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Expense } from "@/lib/types";
import { formatCurrency, monthLabel } from "@/lib/utils";

interface TrendChartProps {
  expenses: Expense[];
}

export default function TrendChart({ expenses }: TrendChartProps) {
  const now = new Date();
  const months: { key: string; label: string }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    months.push({ key, label: monthLabel(`${key}-01`) });
  }

  const totals = new Map<string, number>();
  for (const e of expenses) {
    const key = e.date.slice(0, 7);
    totals.set(key, (totals.get(key) || 0) + e.amount);
  }

  const data = months.map((m) => ({
    label: m.label,
    total: Math.round((totals.get(m.key) || 0) * 100) / 100,
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F6F54" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#1F6F54" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#EFEBDD" />
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#8B9088", fontSize: 12, fontFamily: "var(--font-body)" }}
        />
        <YAxis hide />
        <Tooltip
          formatter={(value: number) => formatCurrency(value)}
          contentStyle={{
            borderRadius: 8,
            border: "1px solid #DDD8C8",
            fontSize: 12.5,
            fontFamily: "var(--font-body)",
          }}
        />
        <Area
          type="monotone"
          dataKey="total"
          stroke="#1F6F54"
          strokeWidth={2}
          fill="url(#trendFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
