import { Dimensions, StyleSheet, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width - 24;

export function MonthlyExpenseChart({ data }: { data: number[] }) {
  const total = data.reduce((a, b) => a + b, 0);

  return (
    <>
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Yearly Expense</Text>
          <Text style={styles.total}>₹ {total.toLocaleString()}</Text>
        </View>

        {/* Chart
        <BarChart
          data={{
            labels: [
              "J",
              "F",
              "M",
              "A",
              "M",
              "J",
              "J",
              "A",
              "S",
              "O",
              "N",
              "D",
            ],
            datasets: [{ data }],
          }}
          width={screenWidth }
          height={190}
          fromZero
          showValuesOnTopOfBars
          withInnerLines={false}
          chartConfig={{
            backgroundColor: "#f8e7e7ff",
            backgroundGradientFrom: "#FFFFFF",
            backgroundGradientTo: "#FFFFFF",
            decimalPlaces: 0,
            barPercentage: 0.55,
            color: () => "#1976D2",
            labelColor: () => "#6B7280",
            propsForLabels: {
              fontSize: 11,
            },
            propsForBackgroundLines: {
              stroke: "#E5E7EB",
            },
          }}
          style={styles.chart}
        /> */}
        <LineChart
          data={{
            labels: [
              "J",
              "F",
              "M",
              "A",
              "M",
              "J",
              "J",
              "A",
              "S",
              "O",
              "N",
              "D",
            ],
            datasets: [
              {
                data,
                strokeWidth: 2, // 👈 line thickness
              },
            ],
          }}
          width={screenWidth - 8}
          height={190}
          fromZero
          withInnerLines={false}
          withOuterLines={false}
          withDots={true}
          chartConfig={{
            backgroundColor: "#FFFFFF",
            backgroundGradientFrom: "#FFFFFF",
            backgroundGradientTo: "#FFFFFF",
            decimalPlaces: 0,
            color: () => "#1976D2",
            labelColor: () => "#6B7280",
            propsForDots: {
              r: "4",
              strokeWidth: "2",
              stroke: "#1976D2",
            },
            propsForLabels: {
              fontSize: 11,
            },
          }}
          bezier // 👈 smooth curve
          style={styles.chart}
        />
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

  header: {
    marginBottom: 8,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },

  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
  },

  total: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1976D2",
    marginTop: 2,
  },

  chart: {
    borderRadius: 10,
    marginTop: 6
  },

  footer: {
    textAlign: "center",
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 6,
  },
});
