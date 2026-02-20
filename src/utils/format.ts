const categoryMap: Record<string, string> = {
  food: "Alimentação",
  accommodation: "Hospedagem",
  transport: "Transporte",
  education: "Educação",
  shopping: "Compras",
  others: "Outros",
  accounts: "Contas",
  health: "Saúde",
  leisure: "Lazer",
  salary: "Salário",
  freelance: "Freelance",
  investments: "Investimentos",
  bonus: "Bônus",
};

export function formatCategory(category: string) {
  return categoryMap[category] ?? category;
}

export function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("pt-BR").format(new Date(dateString));
}

export function formatTransactionType(type: "income" | "expense") {
  return type === "income" ? "Receita" : "Despesa";
}

export const formatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
