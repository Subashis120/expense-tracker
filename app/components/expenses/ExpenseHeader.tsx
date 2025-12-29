import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function ExpenseHeader({
  sortOrder,
  onToggleSort,
  categoryFilter,
  onCategoryChange,
}: {
  sortOrder: "ASC" | "DESC";
  onToggleSort: () => void;
  categoryFilter: string | null;
  onCategoryChange: (value: string | null) => void;
}) {
  return (
    <View style={styles.headerRow}>
      {/* Date + Sort */}
      <View style={[styles.headerCellRow, styles.date]}>
        <Text style={styles.headerText}>Date</Text>
        <TouchableOpacity onPress={onToggleSort} hitSlop={10}>
          <Ionicons
            name={sortOrder === "ASC" ? "arrow-up" : "arrow-down"}
            size={16}
            color="#1976D2"
          />
        </TouchableOpacity>
      </View>

      {/* Category Filter */}
      <View style={[styles.headerCellRow, styles.category]}>
        <Text style={styles.headerText}>Category</Text>
        <Picker
          selectedValue={categoryFilter ?? "ALL"}
          style={styles.categoryPicker}
          onValueChange={(value) =>
            onCategoryChange(value === "ALL" ? null : value)
          }
        >
          <Picker.Item label="All" value="ALL" />
          <Picker.Item label="EMI" value="EMI" />
          <Picker.Item label="Investments" value="Investments" />
          <Picker.Item label="Daily Expenses" value="Daily Expenses" />
          <Picker.Item label="Fuel" value="Fuel" />
          <Picker.Item label="Fast Food" value="Fast Food" />
          <Picker.Item label="Gym" value="Gym" />
        </Picker>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    width:350,
    justifyContent:"space-around",
    paddingVertical: 6,
  },

  headerCellRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },

  headerText: {
    fontWeight: "700",
    fontSize: 13,
    color: "#1F2937",
  },

  date: {
    width: 80,
  },

  category: {
    width: 60,
    marginLeft:40
  },

  amount: {
    width: 100,
    textAlign: "center",
    marginLeft:15
  },

  description: {
    width: 100,
    marginLeft:5
  },

  categoryPicker: {
    height: 28,
    width: 30,
  },
});
