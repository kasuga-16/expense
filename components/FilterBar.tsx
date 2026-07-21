"use client";

import { CATEGORIES } from "@/lib/categories";
import { Category, SortKey } from "@/lib/types";

export interface Filters {
  search: string;
  category: Category | "All";
  startDate: string;
  endDate: string;
  sort: SortKey;
}

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onReset: () => void;
  resultCount: number;
}

export default function FilterBar({
  filters,
  onChange,
  onReset,
  resultCount,
}: FilterBarProps) {
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });

  const hasActiveFilters =
    filters.search ||
    filters.category !== "All" ||
    filters.startDate ||
    filters.endDate;

  return (
    <div className="bg-card border border-rule rounded-card p-4 mb-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-4">
          <label className="block text-xs font-medium uppercase tracking-wide text-ink-faint mb-1.5">
            Search
          </label>
          <input
            type="text"
            placeholder="Search descriptions…"
            value={filters.search}
            onChange={(e) => set({ search: e.target.value })}
            className="w-full rounded-md border border-rule bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ledger/30 focus:border-ledger"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-medium uppercase tracking-wide text-ink-faint mb-1.5">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) =>
              set({ category: e.target.value as Category | "All" })
            }
            className="w-full rounded-md border border-rule bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ledger/30 focus:border-ledger"
          >
            <option value="All">All</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-medium uppercase tracking-wide text-ink-faint mb-1.5">
            From
          </label>
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
            className="w-full rounded-md border border-rule bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ledger/30 focus:border-ledger"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-medium uppercase tracking-wide text-ink-faint mb-1.5">
            To
          </label>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) => set({ endDate: e.target.value })}
            className="w-full rounded-md border border-rule bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ledger/30 focus:border-ledger"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-medium uppercase tracking-wide text-ink-faint mb-1.5">
            Sort by
          </label>
          <select
            value={filters.sort}
            onChange={(e) => set({ sort: e.target.value as SortKey })}
            className="w-full rounded-md border border-rule bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ledger/30 focus:border-ledger"
          >
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="amount-desc">Amount: high to low</option>
            <option value="amount-asc">Amount: low to high</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-rule">
        <p className="text-xs text-ink-faint">
          {resultCount} {resultCount === 1 ? "expense" : "expenses"}
        </p>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-xs font-medium text-ledger-dark hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
