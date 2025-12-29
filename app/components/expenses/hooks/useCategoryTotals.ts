import { useMemo } from "react";
import { Expense } from "../expenses.types";

export function useCategoryTotals(expenses: Expense[]) {
  return useMemo(() => {
    const map: Record<string, number> = {};
    expenses.forEach((e) => {
      const c = e.category || "Others";
      map[c] = (map[c] || 0) + e.amount;
    });
    return map;
  }, [expenses]);
}
