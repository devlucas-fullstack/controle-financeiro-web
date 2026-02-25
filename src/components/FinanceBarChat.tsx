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
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/auth";
import { AxiosError } from "axios";
import { api } from "../services/api";

interface Props {
  year: number;
}

export function FinanceBarChart({ year }: Props) {
  const { session } = useAuth();
  const [data, setData] = useState([]);
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  async function fetchChart() {
    try {
      const response = await api.get("/transactions/monthly-chart", {
        params: {
          year,
        },
      });
      setData(response.data);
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

    fetchChart();
  }, [session, year]);

  return (
    <>
      {errors.api && (
        <div className="text-sm font-semibold text-red-600">
          {errors.api[0]}
        </div>
      )}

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
    </>
  );
}
