import { Ionicons } from "@expo/vector-icons";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export type ViewMode = "DAY" | "CATEGORY";

type Props = {
  viewMode: ViewMode;

  fromDate: Date | null;
  toDate: Date | null;

  onFromDateChange: () => void;
  onToDateChange: () => void;
  onClearDates: () => void;

  onOpenSearch: () => void;
};

export function ExpenseFiltersBar({
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onClearDates,
  onOpenSearch,
  viewMode,
}: Props) {
  return (
    <View style={styles.dateFilterRow}>
      <Text style={styles.dateTitle}>Date:</Text>

      <TouchableOpacity onPress={onFromDateChange} style={styles.dateBtn}>
        <Ionicons name="calendar-outline" size={16} color="#2563EB" />
        <Text style={styles.dateText}>
          {fromDate ? fromDate.toDateString() : "From"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onToDateChange} style={styles.dateBtn}>
        <Ionicons name="calendar-outline" size={16} color="#2563EB" />
        <Text style={styles.dateText}>
          {toDate ? toDate.toDateString() : "To"}
        </Text>
      </TouchableOpacity>

      {(fromDate || toDate) && (
        <TouchableOpacity onPress={onClearDates}>
          <Ionicons name="close-circle" size={22} color="#DC2626" />
        </TouchableOpacity>
      )}

      {viewMode !== "DAY" && (
        <TouchableOpacity onPress={onOpenSearch} style={styles.searchBtn}>
          <Ionicons name="search-outline" size={20} />
          <Text>Search Desc..</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  segment: {
    flexDirection: "row",
    marginHorizontal: 15,
    backgroundColor: "#E5E7EB",
    borderRadius: 14,
    padding: 4,
    marginBottom: 10,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    borderRadius: 12,
  },
  segmentActive: {
    backgroundColor: "#2563EB",
  },
  segmentText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2563EB",
  },
  segmentTextActive: {
    color: "#FFFFFF",
  },
  dateFilterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 15,
    marginBottom: 8,
  },
  dateBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  dateText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1E3A8A",
  },
  dateTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#006affff",
  },
  searchBtn: {
  height: 40,
  width: 40,
  borderRadius: 12,
  backgroundColor: "#EEF2FF", // soft indigo
  alignItems: "center",
  justifyContent: "center",
  borderWidth: 1,
  borderColor: "#E0E7FF",
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.08,
  shadowRadius: 2,
  elevation: 2,
},

});
