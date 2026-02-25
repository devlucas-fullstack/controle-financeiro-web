import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useAuth } from "../hooks/auth";
import { useState, useEffect } from "react";
import { api } from "../services/api";
import { AxiosError } from "axios";

const COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#06b6d4",
  "#6366f1",
];

interface Props {
  month?: number;
  year: number;
}

export function ExpenseChart({ month, year }: Props) {
  const { session } = useAuth();
  const [data, setData] = useState<
    { name: string; value: number; color: string }[]
  >([]);
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  async function fetchExpenseChart() {
    try {
      const response = await api.get("/transactions/expense-chart", {
        params: {
          month,
          year,
        },
      });

      const formatted = response.data.map(
        (item: { name: string; value: number }, index: number) => ({
          name: item.name,
          value: item.value,
          color: COLORS[index % COLORS.length],
        }),
      );

      setData(formatted);

      console.log("API:", response.data);
    } catch (error) {
      if (error instanceof AxiosError) {
        setErrors({
          api: [error.response?.data.message || "Erro no servidor!"],
        });
        return;
      }
    }
  }

  useEffect(() => {
    if (!session) return;

    fetchExpenseChart();
  }, [session, month, year]);

  return (
    <div className="w-full h-75 rounded-2xl p-4 shadow-lg">
      {errors.api && (
        <div className="text-sm font-semibold text-red-600">
          {errors.api[0]}
        </div>
      )}

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={90}
            label={({ percent }) =>
              percent && percent > 0.05 ? `${(percent * 100).toFixed(0)}%` : ""
            }
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>

          <Tooltip
            formatter={(value: number | undefined) =>
              `R$ ${(value ?? 0).toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
              })}`
            }
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
