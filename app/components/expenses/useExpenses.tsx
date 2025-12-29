import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  getExpensesPaginated,
  getMonthlyTotal,
} from "../../service/expenseService";
import { Expense } from "../expenses/expenses.types";

type ExpenseFilter = {
  month: number;
  year: number;
  sortOrder: "ASC" | "DESC";
  category?: string | null;
  fromDate?: Date | null;
  toDate?: Date | null;
};

const PAGE_SIZE = 10;

export function useExpenses({
  month,
  year,
  sortOrder,
  category,
  fromDate,
  toDate,
}: ExpenseFilter) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [monthlyTotal, setMonthlyTotal] = useState(0);

  const loadingRef = useRef(false);
  const requestIdRef = useRef(0);

  // const { refresh } = useLocalSearchParams<{ refresh?: string }>();
  // const router = useRouter();

  console.log("use expense hook");

  useFocusEffect(
    useCallback(()=>{
      reload();
    },[])
  )

  /* ----------------------------------
   * Core loader
   * ---------------------------------- */
  const loadExpenses = useCallback(
    async (reset: boolean) => {
      if (loadingRef.current) return;

      loadingRef.current = true;
      setLoading(true);

      const reqId = ++requestIdRef.current;

      const currentPage = reset ? 1 : page;
      const offset = (currentPage - 1) * PAGE_SIZE;

      const safeFrom = fromDate ?? new Date(year, month, 1);
      const safeTo = toDate ?? new Date(year, month + 1, 0);

      try {
        const res = await getExpensesPaginated(
          offset,
          PAGE_SIZE,
          "created_on",
          sortOrder,
          safeFrom.toISOString(),
          new Date(safeTo.getTime() + 86400000).toISOString(),
          category ?? undefined
        );

        if (reqId !== requestIdRef.current) return;

        const total = await getMonthlyTotal(month, year);
        if (reqId !== requestIdRef.current) return;

        setExpenses(prev =>
          reset
            ? Array.isArray(res.data) ? res.data : []
            : [
                ...(Array.isArray(prev) ? prev : []),
                ...(Array.isArray(res.data) ? res.data : []),
              ]
        );

        setHasMore(currentPage < res.totalPages);
        setMonthlyTotal(total);

        if (!reset) setPage(p => p + 1);
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    },
    [page, month, year, sortOrder, category, fromDate, toDate]
  );

  /* ----------------------------------
   * Reload helper (single source)
   * ---------------------------------- */
  const reload = useCallback(() => {
    requestIdRef.current++;
    loadingRef.current = false;

    setExpenses([]);
    setPage(1);
    setHasMore(true);

    loadExpenses(true);
  }, [loadExpenses]);

  /* ----------------------------------
   * Reload on filters change
   * ---------------------------------- */
  useEffect(() => {
    reload();
  }, [month, year, category, sortOrder, fromDate, toDate]);

  /* ----------------------------------
   * Reload after Add/Edit
   * ---------------------------------- */
  // useEffect(() => {
  //   if (refresh === "1") {
  //     reload();
  //     router.setParams({ refresh: undefined });
  //   }
  // }, [refresh]);

  return {
    expenses,
    loading,
    hasMore,
    monthlyTotal,
    loadMore: () => {
      if (!loadingRef.current && hasMore) {
        loadExpenses(false);
      }
    },
    reload,
  };
}
