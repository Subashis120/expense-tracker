import { StyleSheet, Text, View } from "react-native";

type ExpenseTopBarProps = {
  total: number;
  month: number;
  year: number;
};

export function MonthlySummaryCard({ total, month, year }: ExpenseTopBarProps) {
  // const now = new Date();
  const now = new Date(year, month, 1);

  return (
    <View style={styles.card}>
      <Text style={styles.label}>
        {now.toLocaleString("default", { month: "long", year: "numeric" })}

      </Text>
      <Text style={styles.amount}>₹ {total.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#E3F2FD",
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
  },
  label: { fontSize: 14, fontWeight: "600" },
  amount: { fontSize: 18, fontWeight: "bold", color: "#1976D2" },
});
