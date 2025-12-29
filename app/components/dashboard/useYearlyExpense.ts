import { getYearlyMonthlyTotals } from "@/app/service/expenseService";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

export function useYearlyExpenses(year: number) {
  const [data, setData] = useState<number[]>(Array(12).fill(0));
  const [loading, setLoading] = useState(true);

  useFocusEffect(
      useCallback(() => {
        const fetchData = async () => {
      setLoading(true);

      // Expected: [{ month: 0-11, total: number }]
      const response = await getYearlyMonthlyTotals(year);

      console.log("bar response ", response, " ", year)

      const monthlyTotals = Array(12).fill(0);
      response.forEach((item) => {
        monthlyTotals[item.month] = item.total;
      });

      setData(monthlyTotals);
      setLoading(false);
    };

    fetchData();
      }, [year])
    );

  return { data, loading };
}
