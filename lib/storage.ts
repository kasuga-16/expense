import { Expense } from "./types";
import { generateId } from "./utils";

const STORAGE_KEY = "ledger:expenses";
const SEEDED_KEY = "ledger:seeded";

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as Expense[];
    }
    if (!window.localStorage.getItem(SEEDED_KEY)) {
      const seeded = seedData();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      window.localStorage.setItem(SEEDED_KEY, "1");
      return seeded;
    }
    return [];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch {
    // localStorage unavailable (e.g. private mode quota) — fail silently
  }
}

function seedData(): Expense[] {
  const now = new Date();
  const mk = (
    daysAgo: number,
    amount: number,
    category: Expense["category"],
    description: string
  ): Expense => {
    const d = new Date(now);
    d.setDate(d.getDate() - daysAgo);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;
    return {
      id: generateId(),
      date: iso,
      amount,
      category,
      description,
      createdAt: d.toISOString(),
    };
  };

  return [
    mk(1, 14.5, "Food", "Lunch at the corner deli"),
    mk(2, 62.3, "Shopping", "New running shoes"),
    mk(3, 45.0, "Transportation", "Gas fill-up"),
    mk(4, 120.0, "Bills", "Electricity bill"),
    mk(5, 32.9, "Entertainment", "Movie night"),
    mk(7, 8.75, "Food", "Coffee and pastry"),
    mk(9, 200.0, "Bills", "Internet + phone"),
    mk(11, 54.2, "Shopping", "Groceries top-up"),
    mk(13, 18.0, "Transportation", "Rideshare to airport"),
    mk(15, 27.4, "Entertainment", "Concert tickets deposit"),
    mk(18, 96.6, "Food", "Weekly grocery run"),
    mk(21, 15.0, "Other", "Donation"),
    mk(25, 40.0, "Shopping", "Birthday gift"),
    mk(33, 88.2, "Food", "Dinner with friends"),
    mk(38, 150.0, "Bills", "Car insurance"),
    mk(42, 22.5, "Transportation", "Metro pass"),
  ];
}
