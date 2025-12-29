import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ViewMode } from "./SegmentToggle";

type Props = {
  viewMode: ViewMode;

  fromDate: Date | null;
  toDate: Date | null;
  keyword: string;

  onFromPress: () => void;
  onToPress: () => void;
  onClearDates: () => void;

  onSearchPress: () => void;
  onClearSearch: () => void;
};

export function DateFilterBar({
  viewMode,
  fromDate,
  toDate,
  keyword,
  onFromPress,
  onToPress,
  onClearDates,
  onSearchPress,
  onClearSearch,
}: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>Date:</Text>

      {/* FROM */}
      <TouchableOpacity style={styles.dateBtn} onPress={onFromPress}>
        <Ionicons name="calendar-outline" size={16} color="#2563EB" />
        <Text style={styles.dateText}>
          {fromDate ? fromDate.toDateString() : "From"}
        </Text>
      </TouchableOpacity>

      {/* TO */}
      <TouchableOpacity style={styles.dateBtn} onPress={onToPress}>
        <Ionicons name="calendar-outline" size={16} color="#2563EB" />
        <Text style={styles.dateText}>
          {toDate ? toDate.toDateString() : "To"}
        </Text>
      </TouchableOpacity>

      {/* CLEAR DATES */}
      {(fromDate || toDate) && (
        <TouchableOpacity onPress={onClearDates}>
          <Ionicons name="close-circle" size={22} color="#DC2626" />
        </TouchableOpacity>
      )}

      {/* SEARCH (CATEGORY only) */}
      {viewMode !== "DAY" && (
        <TouchableOpacity
          style={[styles.searchBtn]}
          onPress={keyword ? onClearSearch : onSearchPress}
          activeOpacity={0.85}
        >
          {keyword ? (
            <>
              <Text style={styles.keyword} numberOfLines={1}>
                {keyword}
              </Text>
              <Ionicons name="close-circle" size={18} color="#DC2626" />
            </>
          ) : (
            <>
              <Text style={styles.searchText}>Search Desc..</Text>
              <Ionicons name="search-outline" size={18} />
            </>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 15,
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#006affff",
    paddingStart: 5,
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
  searchBtn: {
    marginLeft: 10,
    backgroundColor: "#dae4efff",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    maxWidth: 160,
  },
  searchText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
  },
  keyword: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
    maxWidth: 110,
  },
});


