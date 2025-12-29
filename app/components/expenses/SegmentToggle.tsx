import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export type ViewMode = "DAY" | "CATEGORY";

type Props = {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
};

export function SegmentToggle({ value, onChange }: Props) {
  return (
    <View style={styles.segment}>
      <TouchableOpacity
        style={[styles.segmentBtn, value === "DAY" && styles.segmentActive]}
        onPress={() => onChange("DAY")}
      >
        <Ionicons
          name="calendar-outline"
          size={16}
          color={value === "DAY" ? "#fff" : "#2563EB"}
        />
        <Text
          style={[
            styles.segmentText,
            value === "DAY" && styles.segmentTextActive,
          ]}
        >
          Day Wise
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.segmentBtn,
          value === "CATEGORY" && styles.segmentActive,
        ]}
        onPress={() => onChange("CATEGORY")}
      >
        <Ionicons
          name="list-outline"
          size={16}
          color={value === "CATEGORY" ? "#fff" : "#2563EB"}
        />
        <Text
          style={[
            styles.segmentText,
            value === "CATEGORY" && styles.segmentTextActive,
          ]}
        >
          Category Wise
        </Text>
      </TouchableOpacity>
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
});
