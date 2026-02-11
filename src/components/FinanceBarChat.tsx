import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    month: "fev.",
    receitas: 7000,
    despesas: 3000,
  },
];

export function FinanceBarChart() {
  return (
    <div className="w-full h-75 rounded-2xl p-4 shadow-lg">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />

          <XAxis dataKey="month" stroke="#a1a1aa" />

          <YAxis stroke="#a1a1aa" />

          <Tooltip
            contentStyle={{
              backgroundColor: "#18181b",
              border: "1px solid #27272a",
              borderRadius: "8px",
            }}
          />

          <Legend />

          <Bar
            dataKey="receitas"
            fill="#10b981"
            name="Receitas"
            radius={[6, 6, 0, 0]}
          />

          <Bar
            dataKey="despesas"
            fill="#ef4444"
            name="Despesas"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
