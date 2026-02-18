type TransactionType = "income" | "expense";

export type TransactionItemProps = {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
};
