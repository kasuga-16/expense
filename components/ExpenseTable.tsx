"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Expense } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import CategoryBadge from "./CategoryBadge";
import ConfirmDialog from "./ConfirmDialog";
import { useExpenses } from "@/hooks/useExpenses";
import { useToast } from "@/hooks/useToast";

interface ExpenseTableProps {
  expenses: Expense[];
}

export default function ExpenseTable({ expenses }: ExpenseTableProps) {
  const router = useRouter();
  const { deleteExpense } = useExpenses();
  const { showToast } = useToast();
  const [pendingDelete, setPendingDelete] = useState<Expense | null>(null);

  if (expenses.length === 0) {
    return (
      <div className="bg-card border border-rule rounded-card py-16 px-6 text-center">
        <p className="font-display font-semibold text-ink">
          No expenses match yet
        </p>
        <p className="text-sm text-ink-faint mt-1">
          Adjust your filters, or add a new expense to get started.
        </p>
        <button
          onClick={() => router.push("/add")}
          className="mt-4 inline-flex items-center rounded-md bg-ledger px-4 py-2 text-sm font-medium text-white hover:bg-ledger-dark transition-colors"
        >
          Add an expense
        </button>
      </div>
    );
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    deleteExpense(pendingDelete.id);
    showToast("Expense deleted", "success");
    setPendingDelete(null);
  }

  return (
    <>
      <div className="bg-card border border-rule rounded-card overflow-hidden">
        {/* Desktop table */}
        <table className="hidden md:table w-full text-sm">
          <thead>
            <tr className="border-b border-rule bg-paper/60 text-left text-xs uppercase tracking-wide text-ink-faint">
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Description</th>
              <th className="px-5 py-3 font-medium text-right">Amount</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e) => (
              <tr
                key={e.id}
                className="border-b border-rule last:border-b-0 hover:bg-paper/50 transition-colors"
              >
                <td className="px-5 py-3.5 text-ink-soft whitespace-nowrap">
                  {formatDate(e.date)}
                </td>
                <td className="px-5 py-3.5">
                  <CategoryBadge category={e.category} />
                </td>
                <td className="px-5 py-3.5 text-ink max-w-xs truncate">
                  {e.description}
                </td>
                <td className="px-5 py-3.5 text-right font-mono font-medium text-ink tabular whitespace-nowrap">
                  {formatCurrency(e.amount)}
                </td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap">
                  <button
                    onClick={() => router.push(`/add?id=${e.id}`)}
                    className="text-xs font-medium text-ink-soft hover:text-ledger-dark mr-4"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setPendingDelete(e)}
                    className="text-xs font-medium text-ink-soft hover:text-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-rule">
          {expenses.map((e) => (
            <div key={e.id} className="px-4 py-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm text-ink font-medium truncate">
                    {e.description}
                  </p>
                  <p className="text-xs text-ink-faint mt-0.5">
                    {formatDate(e.date)}
                  </p>
                </div>
                <p className="font-mono font-semibold text-ink tabular whitespace-nowrap">
                  {formatCurrency(e.amount)}
                </p>
              </div>
              <div className="flex items-center justify-between mt-2.5">
                <CategoryBadge category={e.category} />
                <div className="flex gap-4">
                  <button
                    onClick={() => router.push(`/add?id=${e.id}`)}
                    className="text-xs font-medium text-ink-soft hover:text-ledger-dark"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setPendingDelete(e)}
                    className="text-xs font-medium text-ink-soft hover:text-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete this expense?"
        description={
          pendingDelete
            ? `"${pendingDelete.description}" for ${formatCurrency(
                pendingDelete.amount
              )} will be permanently removed.`
            : ""
        }
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  );
}
