import { useState } from "react";
import { FlatList, ScrollView, View } from "react-native";
import DescriptionModal from "../DescriptionModal";
import { Expense } from "../expenses/expenses.types";
import { ExpenseHeader } from "./ExpenseHeader";
import { ExpenseRow } from "./ExpenseRow";

export function ExpenseTable({
  expenses,
  onReload,
  sortOrder,
  onToggleSort,
  categoryFilter,
  onCategoryChange,
}: {
  expenses: Expense[];
  onReload: () => void;
  sortOrder: "ASC" | "DESC";
  onToggleSort: () => void;

  categoryFilter: string | null;
  onCategoryChange: (value: string | null) => void;
}) {
  const [descModalVisible, setDescModalVisible] = useState(false);
  const [selectedDescription, setSelectedDescription] = useState("");

  return (
    <>
      <View style={{ flexDirection: "row", marginTop:-20 }}>
        {/* Scrollable table */}
        <ScrollView horizontal>
          <View>
            <ExpenseHeader
              sortOrder={sortOrder}
              onToggleSort={onToggleSort}
              categoryFilter={categoryFilter}
              onCategoryChange={onCategoryChange}
            />

            <FlatList
              data={expenses}
              keyExtractor={(i) => i.id.toString()}
              renderItem={({ item }) => (
                <ExpenseRow
                  item={item}
                  onDescriptionPress={(desc) => {
                    setSelectedDescription(desc);
                    setDescModalVisible(true);
                  }}
                  onReload={onReload}
                />
              )}
              scrollEnabled={false}
            />
          </View>
        </ScrollView>

        {/* Fixed actions column */}
        {/* <ExpenseActionsColumn expenses={expenses} onReload={onReload} /> */}
      </View>

      <DescriptionModal
        visible={descModalVisible}
        description={selectedDescription}
        onClose={() => setDescModalVisible(false)}
      />
    </>
  );
}
