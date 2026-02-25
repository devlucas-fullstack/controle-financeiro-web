import { Select } from "../components/Select";
import { Link } from "react-router-dom";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { ExpenseChart } from "../components/ExpenseChart";
import { FinanceBarChart } from "../components/FinanceBarChat";
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/auth";
import { api } from "../services/api";
import { AxiosError } from "axios";
import { formatter } from "../utils/format";

export function Dashboard() {
  const { session } = useAuth();
  const currentDate = new Date();

  const [count, setCount] = useState({
    income: 0,
    expense: 0,
    balance: 0,
  });
  const [month, setMonth] = useState<number | undefined>(
    currentDate.getMonth() + 1,
  );
  const [year, setYear] = useState<number>(currentDate.getFullYear());
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  async function fetchTransactions() {
    try {
      const response = await api.get("/transactions/dashboard", {
        params: {
          month,
          year,
        },
      });
      setCount(response.data);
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

    fetchTransactions();
  }, [session, month, year]);

  return (
    <div>
      <div className="mb-6">
        <div className="bg-white rounded-lg shadow p-4 ">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="flex-1 min-w-50">
                <Select
                  legend="Mês"
                  value={month ?? ""}
                  onChange={(e) =>
                    setMonth(
                      e.target.value ? Number(e.target.value) : undefined,
                    )
                  }
                >
                  <option value="">Todos os meses</option>
                  <option value="1">Janeiro</option>
                  <option value="2">Fevereiro</option>
                  <option value="3">Março</option>
                  <option value="4">Abril</option>
                  <option value="5">Maio</option>
                  <option value="6">Junho</option>
                  <option value="7">Julho</option>
                  <option value="8">Agosto</option>
                  <option value="9">Setembro</option>
                  <option value="10">Outubro</option>
                  <option value="11">Novembro</option>
                  <option value="12">Dezembro</option>
                </Select>
              </div>
              <div className="flex-1 min-w-37.5">
                <Select
                  legend="Ano"
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                >
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div className="flex gap-2 bg-white w-fit rounded-lg p-1 shadow">
          <Link
            to="/"
            className="px-4 py-2 rounded-md text-sm font-medium transition-colors bg-blue-600 text-white"
          >
            Dashboard
          </Link>
          <Link
            to="/transactions"
            className="px-4 py-2 rounded-md text-sm font-medium transition-colors text-gray-700 hover:bg-gray-100"
          >
            Transações
          </Link>
        </div>

        {errors.api && (
          <div className="text-sm text-red-600 font-semibold">
            {errors.api[0]}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium text-gray-700">Receita</h3>
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <div className="text-2xl text-green-600 font-bold">
              R$ {formatter.format(count.income)}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium text-gray-700">Despesa</h3>
              <TrendingDown className="w-4 h-4 text-red-600" />
            </div>
            <div className="text-2xl text-red-600 font-bold">
              R$ {formatter.format(count.expense)}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium text-gray-700">Saldo</h3>
              <Wallet className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl text-blue-600 font-bold">
              R$ {formatter.format(count.balance)}
            </div>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Despesas por Categoria
              </h3>
            </div>
            <div className="p-6">
              <ExpenseChart month={month} year={year} />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Receitas vs Despesas
              </h3>
            </div>
            <div className="p-6">
              <FinanceBarChart year={year} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
