import { Picker } from "@react-native-picker/picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MonthlyExpenseChart } from "./MonthlyExpenseChart";
import { useYearlyExpenses } from "./useYearlyExpense";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function Dashboard() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const currentYear = new Date().getFullYear();

  // URL-driven year (fallback to current year)
  const selectedYear =
    params.year !== undefined ? Number(params.year) : currentYear;

  const onMonthSelect = (monthIndex: number) => {
    router.push({
      pathname: "/components/expenses/ExpenseListScreen",
      params: {
        month: String(monthIndex), // 0-based
        year: String(selectedYear),
      },
    });
  };

  const { data: yearlyData, loading } = useYearlyExpenses(selectedYear);

  return (
    <>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Expense Dashboard</Text>
          <Text style={styles.subtitle}>Track your monthly spending</Text>

          {/* Year Selector */}
          <View style={styles.yearPickerWrapper}>
            <Picker
              selectedValue={selectedYear}
              onValueChange={(year) => router.setParams({ year: String(year) })}
              style={styles.yearPicker}
            >
              {Array.from({ length: 30 }, (_, i) => currentYear - i).map(
                (year) => (
                  <Picker.Item key={year} label={String(year)} value={year} />
                )
              )}
            </Picker>
          </View>

          {/* Month Grid */}
          <View style={styles.monthGrid}>
            {MONTHS.map((month, index) => (
              <TouchableOpacity
                key={month}
                style={styles.monthCard}
                onPress={() => onMonthSelect(index)}
              >
                <Text style={styles.monthText}>{month}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
      {/* Bar Graph */}
      {!loading && <MonthlyExpenseChart data={yearlyData} />}
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 8,
  },

  header: {
    backgroundColor: "#ffffffff",
    padding: 12, // ⬅ reduced
    borderRadius: 12, // ⬅ slightly smaller
    elevation: 3,
  },

  title: {
    fontSize: 20, // ⬅ reduced
    fontWeight: "700",
    color: "#1F2937",
  },

  subtitle: {
    fontSize: 12, // ⬅ reduced
    color: "#6B7280",
    marginTop: 2,
    marginBottom: 8, // ⬅ reduced
  },

  yearPickerWrapper: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    marginBottom: 10, // ⬅ reduced
    overflow: "hidden",
  },

  yearPicker: {
    height: 50, // ⬅ reduced
  },

  monthGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  monthCard: {
    width: "48%",
    backgroundColor: "#E3F2FD",
    paddingVertical: 10, // ⬅ reduced
    marginBottom: 8, // ⬅ reduced
    borderRadius: 8,
    alignItems: "center",
  },

  monthText: {
    fontSize: 13, // ⬅ reduced
    fontWeight: "600",
    color: "#1976D2",
  },
});
