import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  deleteExpense,
  getExpensesPaginated,
  getMonthlyTotal,
  getTotalCount,
} from "../service/expenseService";
import DescriptionModal from "./DescriptionModal";

interface Expense {
  id: number;
  category: string;
  description?: string;
  amount: number;
  created_on: string;
  updated_on: string;
}

export default function ExpenseListScreen() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const [descModalVisible, setDescModalVisible] = useState(false);
  const [selectedDescription, setSelectedDescription] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize, setPageSize] = useState<number>(10);

  const [sortBy, setSortBy] = useState<"created_on" | "amount" | "category">(
    "created_on"
  );
  const [sortOrder, setSortOrder] = useState<"ASC" | "DESC">("DESC");

  const [monthlyTotal, setMonthlyTotal] = useState(0);

  const now = new Date();

  const loadExpenses = async () => {
    setLoading(true);

    const totalCount = await getTotalCount();

    if (!totalCount || totalCount === 0) {
      setExpenses([]);
      setTotalPages(1);
      setCurrentPage(1);
      setLoading(false);
      return;
    }

    const pages = Math.ceil(totalCount / pageSize);
    setTotalPages(pages);

    const safePage = Math.min(currentPage, pages);
    const offset = (safePage - 1) * pageSize;

    const data = await getExpensesPaginated(
      offset,
      pageSize,
      sortBy,
      sortOrder
    );

    const now = new Date();

    const currentYear = now.getFullYear(); // e.g. 2025
    const currentMonth = now.getMonth();

    // monthly total (DB-driven)
    const total = await getMonthlyTotal(currentMonth, currentYear);
    setMonthlyTotal(total);

    setExpenses(data);
    setCurrentPage(safePage);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadExpenses();
    }, [currentPage, pageSize, sortBy, sortOrder])
  );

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
            loadExpenses();
          },
        },
      ]
    );
  };

  const renderRow = ({ item }: { item: Expense }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, styles.categoryCell]} numberOfLines={1}>
        {item.category}
      </Text>

      <Text style={[styles.cell, styles.amountCell]}>₹{item.amount}</Text>

      <TouchableOpacity
        onPress={() => {
          setSelectedDescription(item.description || "");
          setDescModalVisible(true);
        }}
      >
        <Text
          style={[styles.cell, styles.descriptionCell, styles.link]}
          numberOfLines={1}
        >
          {item.description || "-"}
        </Text>
      </TouchableOpacity>

      <Text style={[styles.cell, styles.dateCell]}>
        {new Date(item.created_on).toLocaleDateString()}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* TOP ROW */}
      <View style={styles.topRow}>
        <View style={styles.monthlyCard}>
          <Text style={styles.monthLabel}>
            {now.toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </Text>
          <Text style={styles.monthAmount}>₹ {monthlyTotal.toFixed(2)}</Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/components/add-expense")}
        >
          <Text style={styles.addText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {/* TABLE */}
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <View style={{ flexDirection: "row" }}>
          {/* SCROLLABLE */}
          <ScrollView horizontal>
            <View>
              {/* HEADER */}
              <View style={styles.headerRow}>
                <Text style={[styles.headerCell, styles.categoryCell]}>
                  Category
                </Text>
                <Text style={[styles.headerCell, styles.amountCell]}>
                  Amount
                </Text>
                <Text style={[styles.headerCell, styles.descriptionCell]}>
                  Description
                </Text>
                <Text style={[styles.headerCell, styles.dateCell]}>
                  Created
                </Text>
              </View>

              <FlatList
                data={expenses}
                keyExtractor={(i) => i.id.toString()}
                renderItem={renderRow}
              />
            </View>
          </ScrollView>

          {/* ACTION COLUMN */}
          <View>
            <View style={styles.actionHeaderContainer}>
              <Text style={styles.headerCell}>Actions</Text>
            </View>

            {expenses.map((item) => (
              <View key={item.id} style={styles.actionCell}>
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
        </View>
      )}

      {/* PAGINATION */}
      <View style={styles.paginationRow}>
        {/* Previous */}
        <TouchableOpacity
          onPress={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          style={[styles.pageBtn, currentPage === 1 && styles.pageBtnDisabled]}
        >
          <Text style={styles.pageText}>Prev</Text>
        </TouchableOpacity>

        {/* Page info */}
        <Text style={styles.pageInfo}>
          Page {currentPage} of {totalPages}
        </Text>

        {/* Next */}
        <TouchableOpacity
          onPress={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          style={[
            styles.pageBtn,
            currentPage === totalPages && styles.pageBtnDisabled,
          ]}
        >
          <Text style={styles.pageText}>Next</Text>
        </TouchableOpacity>

        {/* Page Size Dropdown */}
        <View style={styles.pageSizeContainer}>
          <Text style={styles.pageSizeLabel}>Rows:</Text>

          <Picker
            selectedValue={pageSize}
            style={styles.pageSizePicker}
            onValueChange={(value) => {
              setPageSize(value);
              setCurrentPage(1); // reset pagination
            }}
            mode="dropdown"
          >
            {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
              <Picker.Item
                key={n}
                label={String(n)}
                value={n} // ⚠️ number, not string
              />
            ))}
          </Picker>
        </View>
      </View>

      <DescriptionModal
        visible={descModalVisible}
        description={selectedDescription}
        onClose={() => setDescModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  addText: { color: "white", fontWeight: "bold" },

  headerRow: {
    flexDirection: "row",
    borderBottomWidth: 2,
    borderColor: "#f9f4f4ff",
    paddingVertical: 8,

  },
  headerCell: {
    fontWeight: "700",
    fontSize: 14,
  },

  cell: {
    fontSize: 14,
    paddingHorizontal: 4,
  },

  titleCell: { flex: 2 },

  iconBtn: {
    padding: 4,
  },
  scrollableRow: {
    flex: 1,
  },

  link: {
    color: "#16077aff",
    textDecorationLine: "underline",
  },

  actionHeaderContainer: {
    height: 37,
    justifyContent: "center",
    borderBottomWidth: 2,
    borderColor: "#f9f4f4ff",
    paddingLeft:10
  },

  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingVertical: 10,
    height: 44,
    alignItems: "center",
  },

  actionCell: {
    width: 80,
    height: 44,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingLeft: 10,
  },

  categoryCell: { width: 100 },
  amountCell: { width: 80 },
  descriptionCell: { width: 120, },
  dateCell: { width: 100 },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  monthlyCard: {
    backgroundColor: "#E3F2FD",
    padding: 12,
    borderRadius: 8,
    flex: 2,
    marginRight: 10,
  },

  addButton: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },

  monthLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  monthAmount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1976D2",
  },

  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
    gap: 10, // spacing between buttons and text
  },
  pageBtn: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    opacity: 1, // will be reduced if disabled
  },
  pageBtnDisabled: {
    opacity: 0.5,
  },
  pageText: {
    color: "white",
    fontWeight: "600",
  },
  pageInfo: {
    fontWeight: "600",
    fontSize: 14,
    marginHorizontal: 10,
  },

  pageSizeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
    gap: 8,
  },

  pageSizeBtn: {
    borderWidth: 1,
    borderColor: "#2196F3",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },

  pageSizeBtnActive: {
    backgroundColor: "#2196F3",
  },

  pageSizeText: {
    color: "#2196F3",
    fontWeight: "600",
  },

  pageSizeTextActive: {
    color: "#fff",
  },

  paginationRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 15,
  },

  pageSizeWrapper: {
    borderWidth: 1,
    borderColor: "#2196F3",
    borderRadius: 6,
    overflow: "hidden",
    height: 36,
    justifyContent: "center",
  },

  pageSizeContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fcfcfcff",
    borderRadius: 6,
    paddingHorizontal: 6,
    marginLeft:10
  },
  pageSizeLabel: {
    fontWeight: "600",
    marginRight: 2,
  },

  pageSizePicker: {
    height: 50,
    width: 85,
  },
});
