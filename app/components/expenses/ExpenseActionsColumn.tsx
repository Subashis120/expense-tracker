import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { deleteExpense } from "../../service/expenseService";
import { Expense } from "../expenses/expenses.types";

export function ExpenseActionsColumn({
  expenses,
  onReload,
}: {
  expenses: Expense[];
  onReload: () => void;
}) {
  const confirmDelete = (id: number) => {
    Alert.alert(
      "Delete Expense",
      "Are you sure you want to delete this expense?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteExpense(id);
            onReload();
          },
        },
      ]
    );
  };

  return (
    <View>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Actions</Text>
      </View>

      {/* Rows */}
      {expenses.map((item) => (
        <View key={item.id} style={styles.cell}>
          <TouchableOpacity
            onPress={() =>
              router.push(`/components/edit-expense/${item.id}`)
            }
          >
            <Ionicons name="pencil" size={18} color="#1976D2" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => confirmDelete(item.id)}>
            <Ionicons name="trash" size={18} color="#D32F2F" />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 41.5,
    justifyContent: "center",
    borderBottomWidth: 2,
    borderColor: "#f9f4f4ff",
    paddingLeft: 10,
  },
  headerText: {
    fontWeight: "700",
  },
  cell: {
    width: 80,
    height: 44,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingLeft: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
});
