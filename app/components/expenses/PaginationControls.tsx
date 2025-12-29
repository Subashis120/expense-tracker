import { Picker } from "@react-native-picker/picker";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function PaginationControls({
  currentPage,
  totalPages,
  pageSize,
  onPrev,
  onNext,
  onPageSizeChange,
}: any) {
  return (
    <View style={styles.container}>
      {/* Prev */}
      <View>
        <TouchableOpacity
          disabled={currentPage === 1}
          onPress={onPrev}
          style={[styles.pageBtn, currentPage === 1 && styles.disabled]}
        >
          <Text style={styles.btnText}>Prev</Text>
        </TouchableOpacity>
      </View>

      {/* Page info */}
      <View>
        <Text style={styles.pageInfo}>
          {currentPage} / {totalPages}
        </Text>
      </View>

      {/* Next */}
      <View>
        <TouchableOpacity
          disabled={currentPage === totalPages}
          onPress={onNext}
          style={[styles.pageBtn, currentPage === totalPages && styles.disabled]}
        >
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>

      {/* Rows selector */}
      <View style={{marginLeft:10}}>
        <View style={styles.pageSizeWrapper}>
          <Text style={styles.pageSizeText}>
            Rows: <Text style={styles.pageSizeValue}>{pageSize}</Text>
          </Text>

          <Picker
            selectedValue={pageSize}
            onValueChange={onPageSizeChange}
            style={styles.picker}
            dropdownIconColor="#2196F3"
          >
            {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
              <Picker.Item key={n} label={String(n)} value={n} />
            ))}
          </Picker>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },

  pageBtn: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
    minWidth: 70,
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontWeight: "600",
  },

  disabled: {
    opacity: 0.5,
  },

  pageInfo: {
    fontWeight: "600",
    fontSize: 14,
    marginLeft: 10,
    marginRight:10
  },

  pageSizeWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },

  pageSizeText: {
    fontWeight: "600",
    marginRight: 4,
  },

  pageSizeValue: {
    color: "#1976D2",
    fontWeight: "700",
  },

  picker: {
    width: 60,
    height: 36,
  },
});
