import { Category } from "./types";

export const CATEGORIES: Category[] = [
  "Food",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Bills",
  "Other",
];

export const CATEGORY_META: Record<
  Category,
  { color: string; tint: string; label: string }
> = {
  Food: { color: "#1F6F54", tint: "#E4F0EA", label: "Food" },
  Transportation: { color: "#2B6CA9", tint: "#E3ECF4", label: "Transportation" },
  Entertainment: { color: "#8B4FBF", tint: "#EEE5F6", label: "Entertainment" },
  Shopping: { color: "#C97A2B", tint: "#F7E9D8", label: "Shopping" },
  Bills: { color: "#B23A48", tint: "#F6E3E5", label: "Bills" },
  Other: { color: "#6B6F66", tint: "#E9EAE5", label: "Other" },
};
