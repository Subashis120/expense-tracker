import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  addExpense,
  getExpenseById,
  updateExpense,
} from "../service/expenseService";
import AppGradient from "./AppGradient";

interface Props {
  expenseId?: number;
  onSuccess: () => void;
  month?: string;
  year?: string;
}

const getDefaultDateFromMonthYear = (
  month?: string,
  year?: string
): Date | null => {
  if (!month || !year) return null;

  const y = Number(year);
  if (Number.isNaN(y)) return null;

  let m: number;

  // Numeric month ("03", "3")
  if (!Number.isNaN(Number(month))) {
    m = Number(month);
  } else {
    // Month name ("March")
    const monthIndex = new Date(`${month} 1, 2000`).getMonth();
    if (Number.isNaN(monthIndex)) return null;
    m = monthIndex;
  }

  return new Date(y, m, 1);
};

const getMonthBounds = (month?: string, year?: string) => {
  if (!month || !year) return null;

  const y = Number(year);
  if (Number.isNaN(y)) return null;

  let m: number;

  if (!Number.isNaN(Number(month))) {
    m = Number(month); // 0-based
  } else {
    m = new Date(`${month} 1, 2000`).getMonth();
    if (Number.isNaN(m)) return null;
  }

  const minDate = new Date(y, m, 1);
  const maxDate = new Date(y, m + 1, 0); // last day of month

  return { minDate, maxDate };
};

export default function ExpenseForm({
  expenseId,
  onSuccess,
  month,
  year,
}: Props) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const monthBounds = getMonthBounds(month, year);

  const [expenseDate, setExpenseDate] = useState<Date>(
    monthBounds?.minDate ?? new Date()
  );

  const [showDatePicker, setShowDatePicker] = useState(false);

  console.log("add expense form: ", month, " ", year);

  /* ---------------------------
   * Load existing expense
   * --------------------------- */
  useEffect(() => {
    if (!expenseId) return;

    (async () => {
      const data = await getExpenseById(expenseId);
      if (data) {
        setCategory(data.category);
        setAmount(data.amount.toString());
        setDescription(data.description || "");
        setExpenseDate(new Date(data.created_on));
      }
    })();
  }, [expenseId]);

  /* ---------------------------
   * Submit
   * --------------------------- */
  const handleSubmit = async () => {
    if (!category || !amount) {
      Alert.alert("Validation", "Category and Amount are required");
      return;
    }

    if (!expenseDate) {
      Alert.alert("Validation", "Please select a date");
      return;
    }

    const amt = Number(amount);
    if (Number.isNaN(amt) || amt <= 0) {
      Alert.alert("Validation", "Enter a valid amount");
      return;
    }

    try {
      const localDate =
        `${expenseDate.getFullYear()}-` +
        `${String(expenseDate.getMonth() + 1).padStart(2, "0")}-` +
        `${String(expenseDate.getDate()).padStart(2, "0")}`;

      const payload = {
        category: category, // picker value
        description: description || null, // text input
        amount: parseFloat(amount),
        created_on: localDate,
      };

      console.log("expense payload: ", expenseDate);

      if (expenseId) {
        await updateExpense(expenseId, payload);
        Alert.alert("Success", "Expense updated");
      } else {
        await addExpense(payload);
        Alert.alert("Success", "Expense added");
      }

      setTimeout(onSuccess, 150);

      // onSuccess();
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to save expense");
    }
  };

  return (
    <AppGradient>
      <View style={styles.container}>
        <Stack.Screen
          options={{
            title: expenseId ? "Update Expense" : "Add New Expense",
            headerStyle: { backgroundColor: "#acd8f8ff" },
            headerTitleStyle: {
              color: "#1F2937",
              fontWeight: "700",
              fontSize: 18,
            },
            headerTintColor: "#1F2937",
            statusBarStyle: "dark",
            headerShadowVisible: false,
          }}
        />

        {/* Category Picker */}
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={category}
            onValueChange={setCategory}
            style={styles.picker}
          >
            <Picker.Item label="Select Category" value="" />
            <Picker.Item label="EMI" value="EMI" />
            <Picker.Item label="Investments" value="Investments" />
            <Picker.Item label="Daily Expenses" value="Daily Expenses" />
            <Picker.Item label="Fuel" value="Fuel" />
            <Picker.Item label="Fast Food" value="Fast Food" />
            <Picker.Item label="Gym" value="Gym" />
          </Picker>
        </View>

        {/* Amount */}
        <TextInput
          placeholder="Amount"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={styles.input}
        />

        {/* Description */}
        <TextInput
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          style={styles.input}
        />

        {/* Date Picker Button */}
        <TouchableOpacity
          style={[
            styles.dateBtn,
            !expenseDate && styles.dateRequired, // 🔴 highlight if missing
          ]}
          onPress={() => setShowDatePicker(true)}
        >
          <Ionicons name="calendar-outline" size={18} color="#2563EB" />
          <Text style={styles.dateText}>
            {expenseDate ? expenseDate.toDateString() : "Select Date *"}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          // <DateTimePicker
          //   value={expenseDate ?? new Date()}
          //   mode="date"
          //   display="default"
          //   onChange={(_, date) => {
          //     setShowDatePicker(false);
          //     if (date) setExpenseDate(date);
          //   }}
          // />
          <DateTimePicker
            value={expenseDate}
            mode="date"
            display="calendar"
            minimumDate={monthBounds?.minDate}
            maximumDate={monthBounds?.maxDate}
            onChange={(_, selectedDate) => {
              setShowDatePicker(false);
              if (!selectedDate) return;

              // Extra safety guard (prevents manual override bugs)
              if (
                monthBounds &&
                (selectedDate < monthBounds.minDate ||
                  selectedDate > monthBounds.maxDate)
              ) {
                Alert.alert(
                  "Invalid date",
                  "Please select a date within the month"
                );
                return;
              }

              setExpenseDate(selectedDate);
            }}
          />
        )}

        {/* Submit */}
        <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryButtonText}>
            {expenseId ? "Update Expense" : "Add Expense"}
          </Text>
        </TouchableOpacity>
      </View>
    </AppGradient>
  );
}

/* ---------------------------
 * Styles
 * --------------------------- */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  input: {
    borderWidth: 1,
    borderColor: "#e9e0e0ff",
    padding: 12,
    borderRadius: 16,
    marginBottom: 15,
    color: "black",
    height: 50,
  },

  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#e9e0e0ff",
    borderRadius: 16,
    marginBottom: 15,
    overflow: "hidden",
  },

  picker: {
    height: 50,
    color: "black",
  },

  dateBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    marginBottom: 20,
  },

  dateText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E3A8A",
  },

  primaryButton: {
    backgroundColor: "#1767b7ff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  dateRequired: {
    borderWidth: 1.5,
    borderColor: "#DC2626",
    backgroundColor: "#FEF2F2",
  },
});
