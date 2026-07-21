"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useExpenses } from "@/hooks/useExpenses";
import { formatCurrency, formatDate, isSameMonth } from "@/lib/utils";
import PageHeader from "@/components/PageHeader";
import SummaryCard from "@/components/SummaryCard";
import TrendChart from "@/components/TrendChart";
import CategoryChart from "@/components/CategoryChart";
import CategoryBadge from "@/components/CategoryBadge";

export default function DashboardPage() {
  const { expenses, isLoading } = useExpenses();

  const stats = useMemo(() => {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const monthExpenses = expenses.filter((e) => isSameMonth(e.date));
    const monthTotal = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

    const byCategory = new Map<string, number>();
    for (const e of expenses) {
      byCategory.set(e.category, (byCategory.get(e.category) || 0) + e.amount);
    }
    let topCategory = "—";
    let topAmount = 0;
    for (const [cat, amt] of byCategory.entries()) {
      if (amt > topAmount) {
        topAmount = amt;
        topCategory = cat;
      }
    }

    const average = expenses.length > 0 ? total / expenses.length : 0;

    return { total, monthTotal, topCategory, topAmount, average };
  }, [expenses]);

  const recent = useMemo(
    () =>
      [...expenses]
        .sort((a, b) => (a.date < b.date ? 1 : -1))
        .slice(0, 6),
    [expenses]
  );

  if (isLoading) {
    return (
      <div className="px-6 py-8 md:px-10 md:py-10">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-56 bg-rule/50 rounded-md" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-24 bg-rule/40 rounded-card" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 md:px-10 md:py-10">
      <PageHeader
        title="Dashboard"
        subtitle="A running view of where your money is going."
        actions={
          <Link
            href="/add"
            className="inline-flex items-center rounded-md bg-ledger px-4 py-2 text-sm font-medium text-white hover:bg-ledger-dark transition-colors"
          >
            Add expense
          </Link>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <SummaryCard
          label="Total spending"
          value={formatCurrency(stats.total)}
          sublabel={`${expenses.length} expenses logged`}
          accent="ink"
        />
        <SummaryCard
          label="This month"
          value={formatCurrency(stats.monthTotal)}
          sublabel="Spent so far this month"
          accent="ledger"
        />
        <SummaryCard
          label="Top category"
          value={stats.topCategory}
          sublabel={
            stats.topAmount > 0
              ? `${formatCurrency(stats.topAmount)} total`
              : "No data yet"
          }
          accent="clay"
        />
        <SummaryCard
          label="Avg. per expense"
          value={formatCurrency(stats.average)}
          sublabel="Across all recorded expenses"
          accent="ink"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-6">
        <div className="lg:col-span-3 bg-card border border-rule rounded-card p-5">
          <h2 className="font-display font-semibold text-ink text-sm mb-1">
            Spending trend
          </h2>
          <p className="text-xs text-ink-faint mb-2">Last 6 months</p>
          <TrendChart expenses={expenses} />
        </div>
        <div className="lg:col-span-2 bg-card border border-rule rounded-card p-5">
          <h2 className="font-display font-semibold text-ink text-sm mb-1">
            By category
          </h2>
          <p className="text-xs text-ink-faint mb-2">All-time breakdown</p>
          <CategoryChart expenses={expenses} />
        </div>
      </div>

      <div className="bg-card border border-rule rounded-card">
        <div className="flex items-center justify-between px-5 py-4 border-b border-rule">
          <h2 className="font-display font-semibold text-ink text-sm">
            Recent expenses
          </h2>
          <Link
            href="/expenses"
            className="text-xs font-medium text-ledger-dark hover:underline"
          >
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-ink-faint">
            Nothing logged yet — add your first expense to see it here.
          </div>
        ) : (
          <div className="divide-y divide-rule">
            {recent.map((e) => (
              <div
                key={e.id}
                className="flex items-center justify-between px-5 py-3.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CategoryBadge category={e.category} />
                  <p className="text-sm text-ink truncate">{e.description}</p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <p className="text-xs text-ink-faint whitespace-nowrap">
                    {formatDate(e.date)}
                  </p>
                  <p className="font-mono text-sm font-medium text-ink tabular whitespace-nowrap">
                    {formatCurrency(e.amount)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
