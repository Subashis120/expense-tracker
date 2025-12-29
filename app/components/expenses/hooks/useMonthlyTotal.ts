import { getMonthlyTotal } from "@/app/service/expenseService";
import { useEffect, useState } from "react";

export function useMonthlyTotal(month: number, year: number) {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    getMonthlyTotal(month, year).then(setTotal);
  }, [month, year]);

  return total;
}
