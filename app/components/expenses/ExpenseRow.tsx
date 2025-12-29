import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { deleteExpense } from "../../service/expenseService";
import { Expense } from "../expenses/expenses.types";

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  EMI: { bg: "#FFE4E6", text: "#9F1239" },
  Investments: { bg: "#ECFEFF", text: "#155E75" },
  "Daily Expenses": { bg: "#EEF2FF", text: "#3730A3" },
  Others: { bg: "#F0FDF4", text: "#166534" },
};

const FALLBACK_COLORS = [
  { bg: "#FFF7ED", text: "#9A3412" },
  { bg: "#FDF2F8", text: "#9D174D" },
  { bg: "#F0F9FF", text: "#075985" },
];

const getCategoryColor = (category: string) => {
  return CATEGORY_COLORS[category ?? ""] || CATEGORY_COLORS.Others;
};

export type ExpenseRowProps = {
  item: Expense;
  viewmode: "DAY" | "CATEGORY";
  onDescriptionPress?: (desc: string) => void;
  onreload?: ()=>void;
};

export function ExpenseRow({
  item,
  viewmode,
  onDescriptionPress,
  onreload,
}: ExpenseRowProps) {
  const [descVisible, setDescVisible] = useState(false);
  const [activeDescription, setActiveDescription] = useState<string>("");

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
            onreload?.();
          },
        },
      ]
    );
  };

   const handleDescription = (desc: string) => {
    if (!desc || !desc.trim()) {
      setActiveDescription("No description available");
    } else {
      setActiveDescription(desc.trim());
    }
    setDescVisible(true);
  };

  const shortDesc =
    item.description && item.description.length > 20
      ? item.description.slice(0, 20) + "…"
      : item.description || "No description";

  const theme = getCategoryColor(item.category);

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.label}>Date</Text>
          <Text style={styles.date}>
            {new Date(item.created_on).toLocaleDateString()}
          </Text>
        </View>

        <View style={styles.amountBadge}>
          <Text style={styles.amount}>₹ {item.amount}</Text>
        </View>
      </View>

      {/* Category + Description row */}
      <View style={styles.catDescRow}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>

        <TouchableOpacity
          style={styles.descriptionPill}
          onPress={() =>
            handleDescription(item.description || "No description")
          }
        >
          <Text style={styles.description} numberOfLines={1}>
            {shortDesc}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Actions */}

      {viewmode !== "DAY" && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => router.push(`/components/edit-expense/${item.id}`)}
          >
            <Ionicons name="create-outline" size={16} color="#1D4ED8" />
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => confirmDelete(item.id)}
          >
            <Ionicons name="trash-outline" size={16} color="#DC2626" />
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal
        visible={descVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDescVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.descModalCard}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Description</Text>

              <Pressable onPress={() => setDescVisible(false)}>
                <Ionicons name="close" size={22} color="#374151" />
              </Pressable>
            </View>

            {/* Body */}
            <ScrollView>
              <Text style={styles.descText}>{activeDescription}</Text>
            </ScrollView>
          </View>
        </View>
      </Modal>


    </View>
  );
}
const styles = StyleSheet.create({
  //new
  card: {
    backgroundColor: "#ecf6f2ff",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },

  label: {
    fontSize: 10,
    color: "#9CA3AF",
  },

  date: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
  },

  amountBadge: {
    backgroundColor: "#d7ebfaff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
  },

  amount: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1976D2",
  },

  catDescRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },

  categoryBadge: {
    backgroundColor: "#bec5d3ff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  categoryText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#374151",
  },

  descriptionPill: {
    alignSelf: "flex-start", // 🔑 auto size to content
    backgroundColor: "#9ee9cbff",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    maxWidth: 160, // 🔒 prevents overgrowth
  },

  description: {
    fontSize: 12,
    color: "#1D4ED8",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 18,
    borderTopWidth: 1,
    borderColor: "#b6babdff",
    paddingTop: 6,
  },

  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  editText: {
    fontSize: 12,
    color: "#1D4ED8",
    fontWeight: "600",
  },

  deleteText: {
    fontSize: 12,
    color: "#DC2626",
    fontWeight: "600",
  },

  //old

  section: {
    marginBottom: 10,
  },

  descModalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    width: "90%",
    maxHeight: "70%",
    elevation: 6,
  },

  descText: {
    fontSize: 14,
    color: "#1F2937",
    lineHeight: 22,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
});
