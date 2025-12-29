import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MonthlySummaryCard } from "./MonthlySummaryCard";

type ExpenseTopBarProps = {
  monthlyTotal: number;
  mon: number;
  yearIn: number;
};

export function ExpenseTopBar({ monthlyTotal, mon, yearIn }: ExpenseTopBarProps ) {
  return (
    <View style={styles.container}>
      <MonthlySummaryCard total={monthlyTotal} month={mon} year={yearIn} />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push({pathname:"/components/add-expense", params: {
        month: String(mon), // 0-based
        year: String(yearIn),
      },})}
      >
        <Text style={styles.addText}>+ Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",   // 🔑 prevents vertical stretch
    padding: 15, 
  },
  addButton: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addText: {
    color: "white",
    fontWeight: "bold",
  },
});
