import { getExpensesPaginated } from "@/app/service/expenseService";
import { useEffect, useState } from "react";
import { Expense } from "../expenses.types";

export function useCategoryExpenses({
  month,
  year,
  category,
  fromDate,
  toDate,
}: {
  month: number;
  year: number;
  category?: string | null;
  fromDate?: Date | null;
  toDate?: Date | null;
}) {
  const [data, setData] = useState<Expense[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setData([]);
    setPage(1);
    setHasMore(true);
  }, [month, year, category, fromDate, toDate]);

  useEffect(() => {
    getExpensesPaginated(
      (page - 1) * 10,
      10,
      "created_on",
      "DESC",
      (fromDate ?? new Date(year, month, 1)).toISOString(),
      (toDate ?? new Date(year, month + 1, 0)).toISOString(),
      category ?? undefined
    ).then((res) => {
      setData((prev) => [...prev, ...res.data]);
      setHasMore(page < res.totalPages);
    });
  }, [page]);

  return { data, hasMore, loadMore: () => setPage((p) => p + 1) };
}
