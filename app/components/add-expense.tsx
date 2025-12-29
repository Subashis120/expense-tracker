import { router, useLocalSearchParams } from 'expo-router';
import ExpenseForm from './ExpenseForm';

export default function AddExpenseScreen() {
  const { month, year } = useLocalSearchParams<{
      month?: string;
      year?: string;
    }>();

    console.log("add expense: ",month," ", year);
  return (
    <ExpenseForm onSuccess={() => router.back()} month={month} year={year}/>
  );
}
