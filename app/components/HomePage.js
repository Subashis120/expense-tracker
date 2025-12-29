import { useEffect, useState } from 'react';
import { Button, FlatList, Text, View } from 'react-native';
import {
  addExpense,
  deleteExpense,
  getExpenses
} from '../service/expenseService';

export default function HomePage() {
  const [expenses, setExpenses] = useState([]);

  const loadExpenses = async () => {
    const data = await getExpenses();
    setExpenses(data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const addSample = async () => {
    await addExpense({
      title: 'Coffee',
      amount: 120,
      category: 'Food',
      date: new Date().toISOString()
    });
    loadExpenses();
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="Add Expense" onPress={addSample} />

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 8 }}>
            <Text>{item.title} - ₹{item.amount}</Text>
            <Button
              title="Delete"
              onPress={async () => {
                await deleteExpense(item.id);
                loadExpenses();
              }}
            />
          </View>
        )}
      />
    </View>
  );
}
