"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useExpenses } from "@/hooks/useExpenses";
import PageHeader from "@/components/PageHeader";
import ExpenseForm from "@/components/ExpenseForm";

function AddExpenseInner() {
  const searchParams = useSearchParams();
  const editId = searchParams.get("id");
  const { getExpense, isLoading } = useExpenses();
  const existing = editId ? getExpense(editId) : undefined;

  if (isLoading) {
    return <div className="h-64 animate-pulse bg-rule/30 rounded-card" />;
  }

  return (
    <>
      <PageHeader
        title={existing ? "Edit expense" : "Add expense"}
        subtitle={
          existing
            ? "Update the details below and save your changes."
            : "Log a new expense with date, amount, category, and a short note."
        }
      />
      <ExpenseForm existing={existing} />
    </>
  );
}

export default function AddExpensePage() {
  return (
    <div className="px-6 py-8 md:px-10 md:py-10">
      <Suspense fallback={<div className="h-64 animate-pulse bg-rule/30 rounded-card" />}>
        <AddExpenseInner />
      </Suspense>
    </div>
  );
}
