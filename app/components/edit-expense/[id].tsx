import { router, useLocalSearchParams } from 'expo-router';
import ExpenseForm from '../ExpenseForm';


export default function EditExpenseScreen() {
  const params = useLocalSearchParams();// URL param

  const id = Number(params.id);

  const expenseId = Number(id);

  return (
    <ExpenseForm expenseId={expenseId} onSuccess={() => router.back()} />
  );
}
