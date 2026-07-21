"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useExpenses } from "@/hooks/useExpenses";
import { useToast } from "@/hooks/useToast";
import PageHeader from "@/components/PageHeader";
import FilterBar, { Filters } from "@/components/FilterBar";
import ExpenseTable from "@/components/ExpenseTable";
import { exportToCSV, formatCurrency } from "@/lib/utils";

const DEFAULT_FILTERS: Filters = {
  search: "",
  category: "All",
  startDate: "",
  endDate: "",
  sort: "date-desc",
};

export default function ExpensesPage() {
  const { expenses, isLoading } = useExpenses();
  const { showToast } = useToast();
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    let result = expenses.filter((e) => {
      if (
        filters.search &&
        !e.description.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }
      if (filters.category !== "All" && e.category !== filters.category) {
        return false;
      }
      if (filters.startDate && e.date < filters.startDate) {
        return false;
      }
      if (filters.endDate && e.date > filters.endDate) {
        return false;
      }
      return true;
    });

    result = result.sort((a, b) => {
      switch (filters.sort) {
        case "date-asc":
          return a.date.localeCompare(b.date);
        case "amount-desc":
          return b.amount - a.amount;
        case "amount-asc":
          return a.amount - b.amount;
        case "date-desc":
        default:
          return b.date.localeCompare(a.date);
      }
    });

    return result;
  }, [expenses, filters]);

  const filteredTotal = useMemo(
    () => filtered.reduce((sum, e) => sum + e.amount, 0),
    [filtered]
  );

  function handleExport() {
    if (filtered.length === 0) {
      showToast("No expenses to export", "error");
      return;
    }
    exportToCSV(filtered);
    showToast(`Exported ${filtered.length} expenses to CSV`, "success");
  }

  return (
    <div className="px-6 py-8 md:px-10 md:py-10">
      <PageHeader
        title="Expenses"
        subtitle={
          isLoading
            ? "Loading…"
            : `${formatCurrency(filteredTotal)} across ${filtered.length} ${
                filtered.length === 1 ? "expense" : "expenses"
              } shown`
        }
        actions={
          <>
            <button
              onClick={handleExport}
              className="inline-flex items-center rounded-md border border-rule bg-card px-4 py-2 text-sm font-medium text-ink-soft hover:bg-paper transition-colors"
            >
              Export CSV
            </button>
            <Link
              href="/add"
              className="inline-flex items-center rounded-md bg-ledger px-4 py-2 text-sm font-medium text-white hover:bg-ledger-dark transition-colors"
            >
              Add expense
            </Link>
          </>
        }
      />

      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        resultCount={filtered.length}
      />

      {isLoading ? (
        <div className="animate-pulse space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 bg-rule/30 rounded-md" />
          ))}
        </div>
      ) : (
        <ExpenseTable expenses={filtered} />
      )}
    </div>
  );
}
