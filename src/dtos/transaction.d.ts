type TransactionType = "income" | "expense";

export type TransactionItemProps = {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
};

export type TransactionItemAdminProps = {
  id: string;
  user: string;
  role: string;
  email: string;
  transactionsCount: string;
  income: number;
  expense: number;
  balance: number;
};
