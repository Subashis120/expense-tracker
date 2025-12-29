import { StyleSheet, Text, View } from "react-native";
type DayExpense = {
  date: string;
  totalAmount: number;
  count: number;
};
export function DayExpenseCard({ item }: { item: DayExpense }) {
  return (
    <View style={styles.dayCard}>
      <View>
        <Text style={styles.dayDate}>{item.date}</Text>
        <Text style={styles.dayCount}>{item.count} expenses</Text>
      </View>

      <Text style={styles.dayAmount}>₹ {item.totalAmount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({

  dayCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    elevation: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  dayDate: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
  },

  dayCount: {
    fontSize: 12,
    color: "#6B7280",
  },

  dayAmount: {
    fontSize: 16,
    fontWeight: "800",
    color: "#2563EB",
  },
});
