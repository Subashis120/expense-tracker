import { FlatList } from "react-native";
import { ExpenseRow } from "./ExpenseRow";
import { useCategoryExpenses } from "./hooks/useCategoryExpenses";
import { useDayWiseExpenses } from "./hooks/useDayWiseExpenses";


export function ExpenseDayList({
  month,
  year,
  filters,
}: {
  month: number;
  year: number;
  filters: any;
}) {
  const { data } = useCategoryExpenses({
    month,
    year,
    category: null,
    fromDate: filters.fromDate,
    toDate: filters.toDate,
  });

  const dayWise = useDayWiseExpenses(data);

  return (
    <FlatList
      data={dayWise}
      keyExtractor={(i) => i.id.toString()}
      renderItem={({ item }) => (
        <ExpenseRow item={item} viewmode="DAY" />
      )}
    />
  );
}
