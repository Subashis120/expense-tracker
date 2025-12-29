import {
  getExpensesByMonth,
  getMonthlyTotal,
} from "@/app/service/expenseService";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Stack, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FlatList } from "react-native";
import AppGradient from "../AppGradient";
import { CategorySummary } from "./CategorySummary";
import { DateFilterBar } from "./DateFilterbar";
import { ExpenseRow } from "./ExpenseRow";
import { Expense } from "./expenses.types";
import { ExpenseTopBar } from "./ExpenseTopBar";
import { useCategorySummary } from "./hooks/useCategorySummary";
import { useSearchExpenses } from "./hooks/useSearchExpenses";
import { SearchDialog } from "./SearchDialog";
import { SegmentToggle } from "./SegmentToggle";

export default function ExpenseListScreen() {
  const { month, year } = useLocalSearchParams<{
    month?: string;
    year?: string;
  }>();

  const m = Number(month ?? new Date().getMonth());
  const y = Number(year ?? new Date().getFullYear());

  type ViewMode = "DAY" | "CATEGORY";
  const [viewMode, setViewMode] = useState<ViewMode>("DAY");

  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const categoryTimer = useRef<number | null>(null);

  const [baseExpenses, setBaseExpenses] = useState<Expense[]>([]);
  const [loadingBase, setLoadingBase] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  const toggleCategory = (cat: string) => {
    if (categoryTimer.current) clearTimeout(categoryTimer.current);
    categoryTimer.current = setTimeout(() => {
      setCategoryFilter((prev) => (prev === cat ? null : cat));
    }, 150);
  };

  /** --------------------
   * CATEGORY SUMMARY
   --------------------- */
  const { categoryWiseTotals } = useCategorySummary(m, y, reloadKey);

  /** --------------------
   * DATE FILTERS
   --------------------- */
  const [fromDate, setFromDate] = useState<Date | null>(null);
  const [toDate, setToDate] = useState<Date | null>(null);

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  /** --------------------
   * SEARCH
   --------------------- */
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [keyword, setKeyword] = useState("");
  const [monthlyTotal, setMonthlyTotal] = useState(0);

  const reloadExpenses = () => {
    setReloadKey((k) => k + 1);
  };

  useEffect(() => {
    if (keyword.trim()) {
      search(keyword, fromDate, toDate);
    }
  }, [reloadKey]);

  useFocusEffect(
    useCallback(() => {
      let alive = true;

      const load = async () => {
        setLoadingBase(true);
        try {
          const data = await getExpensesByMonth(
            m,
            y,
            fromDate,
            toDate,
            categoryFilter
          );
          if (alive) setBaseExpenses(data ?? []);
        } finally {
          if (alive) setLoadingBase(false);
        }
      };

      load();

      return () => {
        alive = false;
      };
    }, [m, y, fromDate, toDate, categoryFilter, reloadKey])
  );

  useFocusEffect(
    useCallback(() => {
      let alive = true;

      getMonthlyTotal(m, y).then((total) => {
        if (alive) setMonthlyTotal(total ?? 0);
      });

      return () => {
        alive = false;
      };
    }, [m, y, reloadKey])
  );

  const {
    results: searchResults,
    error: searchError,
    search,
    clear: clearSearch,
  } = useSearchExpenses();

  /** --------------------
   * DATA SOURCE (TEMP)
   * until list hook is extracted
   --------------------- */
  const expenses: Expense[] =
    keyword.trim().length > 0 ? searchResults : baseExpenses;

  const safeExpenses = Array.isArray(expenses) ? expenses : [];

  /** --------------------
   * DAY-WISE TRANSFORM
   --------------------- */
  const dayWiseExpenses = useMemo<Expense[]>(() => {
    if (!safeExpenses.length) return [];

    const map = new Map<string, Expense>();

    safeExpenses.forEach((e) => {
      const d = new Date(e.created_on);
      const key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
      const id = Number(key.replace(/-/g, ""));

      if (!map.has(key)) {
        map.set(key, {
          id,
          amount: 0,
          category: "Daily Total",
          description: "",
          created_on: e.created_on,
          updated_on: e.updated_on,
        });
      }

      const entry = map.get(key)!;
      entry.amount += e.amount;
      const count = entry.description
        ? parseInt(entry.description.replace(/\D/g, ""), 10)
        : 0;
      entry.description = `(${count + 1}) expenses`;
    });

    return Array.from(map.values()).sort(
      (a, b) =>
        new Date(b.created_on).getTime() - new Date(a.created_on).getTime()
    );
  }, [safeExpenses]);

  /** --------------------
   * LIST SOURCE
   --------------------- */
  const listData = viewMode === "DAY" ? dayWiseExpenses : safeExpenses;

  /** --------------------
   * DESCRIPTION MODAL
   --------------------- */
  const [descVisible, setDescVisible] = useState(false);
  const [activeDescription, setActiveDescription] = useState("");

  const handleDescription = (desc: string) => {
    setActiveDescription(desc?.trim() || "No description available");
    setDescVisible(true);
  };

  return (
    <AppGradient>
      <Stack.Screen
        options={{
          title: "Daily Expense List",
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

      <ExpenseTopBar monthlyTotal={monthlyTotal} mon={m} yearIn={y} />

      <CategorySummary
        totals={categoryWiseTotals}
        activeCategory={categoryFilter}
        onToggleCategory={toggleCategory}
      />

      <SegmentToggle value={viewMode} onChange={setViewMode} />

      <DateFilterBar
        viewMode={viewMode}
        fromDate={fromDate}
        toDate={toDate}
        keyword={keyword}
        onFromPress={() => setShowFromPicker(true)}
        onToPress={() => setShowToPicker(true)}
        onClearDates={() => {
          setFromDate(null);
          setToDate(null);
        }}
        onSearchPress={() => setSearchVisible(true)}
        onClearSearch={() => {
          clearSearch();
          setKeyword("");
        }}
      />

      {showFromPicker && (
        <DateTimePicker
          value={fromDate ?? new Date()}
          mode="date"
          display="default"
          onChange={(_, date) => {
            setShowFromPicker(false);
            if (date) setFromDate(date);
          }}
        />
      )}

      {showToPicker && (
        <DateTimePicker
          value={toDate ?? new Date()}
          mode="date"
          display="default"
          onChange={(_, date) => {
            setShowToPicker(false);
            if (date) setToDate(date);
          }}
        />
      )}

      <SearchDialog
        visible={searchVisible}
        value={searchText}
        error={searchError}
        onChange={setSearchText}
        onCancel={() => setSearchVisible(false)}
        onSearch={() => {
          search(searchText, fromDate, toDate);
          setKeyword(searchText);
          setSearchVisible(false);
        }}
      />

      <FlatList
        data={listData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ExpenseRow
            item={item}
            viewmode={viewMode}
            onDescriptionPress={handleDescription}
            onreload={reloadExpenses}
          />
        )}
        contentContainerStyle={{ padding: 15, paddingBottom: 30 }}
      />
    </AppGradient>
  );
}
