import { ExpenseTopBar } from "./ExpenseTopBar";
import { useMonthlyTotal } from "./hooks/useMonthlyTotal";


export function ExpenseTopSummary({
  month,
  year,
}: {
  month: number;
  year: number;
}) {
  const total = useMonthlyTotal(month, year);

  return <ExpenseTopBar monthlyTotal={total} mon={month} yearIn={year} />;
}
