import { useMemo } from "react";
import { Expense } from "../expenses.types";

export function useDayWiseExpenses(expenses: Expense[]) {
  return useMemo(() => {
    const map = new Map<string, Expense>();

    expenses.forEach((e) => {
      const d = new Date(e.created_on);
      const key = d.toISOString().split("T")[0];

      if (!map.has(key)) {
        map.set(key, {
          id: Number(key.replace(/-/g, "")),
          amount: 0,
          category: "Daily Total",
          description: "",
          created_on: e.created_on,
          updated_on: e.updated_on,
        });
      }

      map.get(key)!.amount += e.amount;
    });

    return Array.from(map.values());
  }, [expenses]);
}
