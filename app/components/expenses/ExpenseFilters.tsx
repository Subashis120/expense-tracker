import { Text, TouchableOpacity, View } from "react-native";

type Filters = {
  category: string | null;
  fromDate: Date | null;
  toDate: Date | null;
  keyword: string;
};

export function ExpenseFilters({
  filters,
  onChange,
  viewMode,
  onModeChange,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  viewMode: "DAY" | "CATEGORY";
  onModeChange: (v: "DAY" | "CATEGORY") => void;
}) {
  return (
    <View style={{ padding: 10 }}>
      <TouchableOpacity onPress={() => onModeChange("DAY")}>
        <Text>Day Wise</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onModeChange("CATEGORY")}>
        <Text>Category Wise</Text>
      </TouchableOpacity>
    </View>
  );
}
