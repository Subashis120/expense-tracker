import { FlatList } from "react-native";
import { ExpenseRow } from "./ExpenseRow";
import { useCategoryExpenses } from "./hooks/useCategoryExpenses";

export function ExpenseCategoryList({
  month,
  year,
  filters,
}: {
  month: number;
  year: number;
  filters: any;
}) {
  const { data, hasMore, loadMore } = useCategoryExpenses({
    month,
    year,
    category: filters.category,
    fromDate: filters.fromDate,
    toDate: filters.toDate,
  });

  return (
    <FlatList
      data={data}
      keyExtractor={(i) => i.id.toString()}
      onEndReached={() => hasMore && loadMore()}
      renderItem={({ item }) => (
        <ExpenseRow item={item} viewmode="CATEGORY" />
      )}
    />
  );
}
