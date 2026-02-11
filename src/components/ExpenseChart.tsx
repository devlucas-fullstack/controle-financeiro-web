import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Moradia", value: 52, color: "#3b82f6" },
  { name: "Alimentação", value: 22, color: "#8b5cf6" },
  { name: "Educação", value: 12, color: "#ec4899" },
  { name: "Contas", value: 6, color: "#f59e0b" },
  { name: "Saúde", value: 4, color: "#10b981" },
  { name: "Transporte", value: 3, color: "#06b6d4" },
  { name: "Lazer", value: 2, color: "#6366f1" },
];

export function ExpenseChart() {
  return (
    <div className="w-full h-75 rounded-2xl p-4 shadow-lg">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={80}
            label={({ name, percent }) =>
              `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
