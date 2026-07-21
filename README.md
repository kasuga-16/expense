# Ledger — Expense Tracker

A modern, professional personal expense tracker built with Next.js 14 (App
Router), TypeScript, and Tailwind CSS. Data is stored in the browser's
`localStorage`, so nothing leaves your machine.

## Getting started

**Requirements:** Node.js 18.17 or later, and npm.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
# http://localhost:3000
```

The app seeds a handful of sample expenses the first time it runs, so the
dashboard and charts have something to show immediately. Delete them anytime
from the Expenses page — your own data will persist normally after that.

To build for production:

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx          Root layout: fonts, providers, sidebar shell
  page.tsx            Dashboard (summary cards, charts, recent activity)
  expenses/page.tsx   Full expense list with search, filters, sort, CSV export
  add/page.tsx        Add / edit expense form (edit via ?id=<expenseId>)
  globals.css         Tailwind + base styles
components/           UI building blocks (form, table, charts, badges, etc.)
hooks/                useExpenses (state + localStorage) and useToast
lib/                  Types, category metadata, formatting/CSV utilities, storage
```

## Features

- **Add / edit / delete expenses** — date, amount, category, and description,
  with inline validation (required fields, positive amount, no future dates,
  120-character description limit).
- **Dashboard** — total spending, this month's spending, top category, and
  average per expense, plus a 6-month spending trend chart and an all-time
  category breakdown chart.
- **Expenses list** — search by description, filter by category and date
  range, sort by date or amount, with a live result count and total.
- **CSV export** — exports exactly what's currently filtered/sorted on the
  Expenses page.
- **Responsive design** — a fixed sidebar on desktop, a bottom tab bar on
  mobile, and a card-based list view on small screens instead of a squeezed
  table.
- **Feedback throughout** — toasts for add/edit/delete/export, a confirmation
  dialog before deleting, loading skeletons while data is read from
  `localStorage`, and a clear empty state when filters match nothing.

## How to test it

1. **Add an expense** — go to *Add expense*, submit the empty form to see
   validation messages, then fill it in (try a future date and a negative
   amount to confirm those are rejected) and save. You'll land on the
   Expenses list with a confirmation toast and your new row at the top.
2. **Edit an expense** — from the Expenses list, click *Edit* on any row,
   change a field, and save. The row should update in place.
3. **Delete an expense** — click *Delete*, confirm in the dialog, and verify
   the row disappears and totals update.
4. **Filter and search** — try the search box, a category filter, and a date
   range together; confirm the result count and total update, and that
   *Clear filters* resets everything.
5. **Sort** — switch between newest/oldest and amount high/low and confirm
   the row order changes accordingly.
6. **Export CSV** — with a filter applied, click *Export CSV* and open the
   downloaded file to confirm it only contains the filtered rows.
7. **Dashboard** — confirm the summary cards, trend chart, and category chart
   update as you add, edit, or delete expenses.
8. **Responsive check** — resize the browser (or use dev tools device mode)
   below `md` width to see the sidebar become a bottom tab bar and the table
   become stacked cards.
9. **Persistence** — refresh the page or close and reopen the tab; your
   expenses should still be there, since they're saved to `localStorage`.

## Notes on the data layer

This is a demo data layer intended for a single browser: expenses live in
`localStorage` under the key `ledger:expenses`. To wire this up to a real
backend, replace the read/write calls in `lib/storage.ts` and the
`ExpenseProvider` in `hooks/useExpenses.tsx` with API calls — the rest of the
app (forms, charts, filters) only depends on the `useExpenses()` hook's
interface, not on how the data is persisted.
