import { useState } from 'react';
import {
    Alert,
    Button,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';
import { addExpense, getExpenses } from '../service/expenseService';

export default function AddExpenseScreen() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const [expenses, setExpenses] = useState([]);
  
    const loadExpenses = async () => {
      const data = await getExpenses();
      setExpenses(data);
    };

  const onSubmit = async () => {
    if (!title || !amount) {
      Alert.alert('Validation', 'Title and Amount are required');
      return;
    }

    try {
      await addExpense({
        title,
        amount: parseFloat(amount),
        category,
        date: new Date().toISOString()
      });

      Alert.alert('Expenses', loadExpenses());

      Alert.alert('Success', 'Expense added successfully');

      // Reset form
      setTitle('');
      setAmount('');
      setCategory('');

      // Optional: go back
    //   navigation?.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to add expense');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Expense</Text>

      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={styles.input}
      />

      <TextInput
        placeholder="Category (optional)"
        value={category}
        onChangeText={setCategory}
        style={styles.input}
      />

      <Button title="Save Expense" onPress={onSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 6,
    marginBottom: 15,
    color:"white"
  }
});
