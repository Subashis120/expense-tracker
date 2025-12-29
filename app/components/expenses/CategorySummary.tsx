import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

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

const getCategoryColor = (category: string, index: number) =>
  CATEGORY_COLORS[category] ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length];

interface Props {
  totals: Record<string, number>;
  activeCategory: string | null;
  onToggleCategory: (category: string) => void;
}

export function CategorySummary({
  totals,
  activeCategory,
  onToggleCategory,
}: Props) {
  const [infoVisible, setInfoVisible] = useState(false);

  return (
    <>
      {/* Header */}
      <View style={styles.categoryHeader}>
        <Text style={styles.categoryTitle}>Categories Spent On</Text>

        <TouchableOpacity onPress={() => setInfoVisible(true)} style={{marginTop: -6}}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color="#2563EB"
          />
        </TouchableOpacity>
      </View>

      {/* Info Modal */}
      <Modal
        visible={infoVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setInfoVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Category Filter</Text>

              <Pressable onPress={() => setInfoVisible(false)}>
                <Ionicons name="close" size={22} color="#374151" />
              </Pressable>
            </View>

            <Text style={styles.modalText}>
              • Tap on a category to filter expenses.{"\n"}
              • Tap the same category again to clear the filter.
            </Text>
          </View>
        </View>
      </Modal>

      {/* Category Cards */}
      <View style={styles.categorySummary}>
        {Object.entries(totals).map(([category, total], index) => {
          const colors = getCategoryColor(category, index);
          const isActive = activeCategory === category;

          return (
            <TouchableOpacity
              key={category}
              activeOpacity={0.85}
              onPress={() => onToggleCategory(category)}
              style={[
                styles.categoryCard,
                { backgroundColor: colors.bg },
                isActive && styles.activeCategoryCard,
              ]}
            >
              <Text style={[styles.categoryName, { color: colors.text }]}>
                {category}
              </Text>

              <Text style={[styles.categoryAmount, { color: colors.text }]}>
                ₹ {total.toFixed(0)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 15,
    marginTop: 2,
    marginBottom: 6,
  },

  categoryTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 6,
  },

  categorySummary: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 15,
    marginTop: -20,
  },

  categoryCard: {
    width: "32%",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 8,
    elevation: 1,
  },

  activeCategoryCard: {
    borderWidth: 2,
    borderColor: "#2563EB",
    transform: [{ scale: 0.97 }],
  },

  categoryName: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
    textAlign: "center",
  },

  categoryAmount: {
    fontSize: 15,
    fontWeight: "700",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    width: "85%",
    elevation: 6,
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

  modalText: {
    fontSize: 13,
    color: "#374151",
    lineHeight: 20,
  },
});
