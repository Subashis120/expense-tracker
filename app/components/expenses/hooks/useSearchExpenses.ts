import { searchExpensesByDescription } from "@/app/service/expenseService";
import { useCallback, useRef, useState } from "react";
import { Expense } from "../expenses.types";


export function useSearchExpenses() {
  const [results, setResults] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const aliveRef = useRef(true);

  const search = useCallback(
    async (keyword: string, fromDate?: Date | null, toDate?: Date | null) => {
      if (!keyword.trim()) {
        setResults([]);
        setError("");
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await searchExpensesByDescription(
          keyword,
          fromDate,
          toDate
        );

        if (!aliveRef.current) return;

        if (!data.length) {
          setError("No data found");
          setResults([]);
        } else {
          setResults(data);
        }
      } finally {
        if (aliveRef.current) setLoading(false);
      }
    },
    []
  );

  const clear = () => {
    setResults([]);
    setError("");
  };

  return {
    results,
    loading,
    error,
    search,
    clear,
  };
}
