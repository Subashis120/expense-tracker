export interface Expense {
  id: number;
  created_on: string;
  category: string;
  description?: string;
  amount: number;
  updated_on: string;
}
