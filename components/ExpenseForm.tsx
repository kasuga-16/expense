"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES } from "@/lib/categories";
import { Category, Expense, ExpenseFormErrors, ExpenseInput } from "@/lib/types";
import { todayISO } from "@/lib/utils";
import { useExpenses } from "@/hooks/useExpenses";
import { useToast } from "@/hooks/useToast";

interface ExpenseFormProps {
  existing?: Expense;
}

export default function ExpenseForm({ existing }: ExpenseFormProps) {
  const router = useRouter();
  const { addExpense, updateExpense } = useExpenses();
  const { showToast } = useToast();

  const [date, setDate] = useState(existing?.date ?? todayISO());
  const [amount, setAmount] = useState(
    existing ? String(existing.amount) : ""
  );
  const [category, setCategory] = useState<Category>(
    existing?.category ?? "Food"
  );
  const [description, setDescription] = useState(existing?.description ?? "");
  const [errors, setErrors] = useState<ExpenseFormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  function validate(): ExpenseFormErrors {
    const next: ExpenseFormErrors = {};
    if (!date) {
      next.date = "Pick a date for this expense.";
    } else if (date > todayISO()) {
      next.date = "Date can't be in the future.";
    }
    const parsedAmount = Number(amount);
    if (!amount.trim()) {
      next.amount = "Enter an amount.";
    } else if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      next.amount = "Amount must be a number greater than 0.";
    } else if (parsedAmount > 1_000_000) {
      next.amount = "That amount looks too large — double-check it.";
    }
    if (!description.trim()) {
      next.description = "Add a short description.";
    } else if (description.trim().length > 120) {
      next.description = "Keep the description under 120 characters.";
    }
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    const input: ExpenseInput = {
      date,
      amount: Math.round(Number(amount) * 100) / 100,
      category,
      description: description.trim(),
    };

    if (existing) {
      updateExpense(existing.id, input);
      showToast("Expense updated", "success");
    } else {
      addExpense(input);
      showToast("Expense added", "success");
    }
    router.push("/expenses");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 max-w-xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Date" error={errors.date} htmlFor="date">
          <input
            id="date"
            type="date"
            value={date}
            max={todayISO()}
            onChange={(e) => setDate(e.target.value)}
            className={inputClasses(!!errors.date)}
          />
        </Field>

        <Field label="Amount" error={errors.amount} htmlFor="amount">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint text-sm">
              $
            </span>
            <input
              id="amount"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={`${inputClasses(!!errors.amount)} pl-6 font-mono`}
            />
          </div>
        </Field>
      </div>

      <Field label="Category" error={errors.category} htmlFor="category">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-md border px-2 py-2 text-xs font-medium transition-colors ${
                category === c
                  ? "border-ledger bg-ledger-tint text-ledger-dark"
                  : "border-rule text-ink-soft hover:border-ink-faint"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Description" error={errors.description} htmlFor="description">
        <input
          id="description"
          type="text"
          placeholder="e.g. Groceries at Whole Foods"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={inputClasses(!!errors.description)}
          maxLength={120}
        />
      </Field>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center rounded-md bg-ledger px-5 py-2.5 text-sm font-medium text-white hover:bg-ledger-dark transition-colors disabled:opacity-60"
        >
          {existing ? "Save changes" : "Add expense"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-md px-4 py-2.5 text-sm font-medium text-ink-soft hover:bg-rule/40 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-medium uppercase tracking-wide text-ink-faint mb-1.5"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClasses(hasError: boolean) {
  return `w-full rounded-md border bg-white px-3 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-ledger/30 ${
    hasError ? "border-danger" : "border-rule focus:border-ledger"
  }`;
}
