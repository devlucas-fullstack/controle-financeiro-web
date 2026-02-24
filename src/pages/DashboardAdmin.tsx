import { Users, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { TransactionItemAdmin } from "../components/TransactionItemAdmin";
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/auth";
import { api } from "../services/api";
import { AxiosError } from "axios";
import { formatter } from "../utils/format";
import type { TransactionItemAdminProps } from "../dtos/transaction";

export function DashboardAdmin() {
  const { session } = useAuth();

  const [count, setCount] = useState({
    expense: 0,
    income: 0,
    balance: 0,
    totalUsers: 0,
  });
  const [transactions, setTransactions] = useState<TransactionItemAdminProps[]>(
    [],
  );
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  async function fetchAdmin() {
    try {
      const responseDashboard = await api.get("/transactions/dashboard/admin");
      const responseTransactions = await api.get(
        "/transactions/users-transaction",
      );
      setCount(responseDashboard.data);
      setTransactions(responseTransactions.data);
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

    fetchAdmin();
  }, [session]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Painel Administrativo
        </h2>
        <p className="text-gray-600">
          Visão geral de todos os usuários do sistema
        </p>
      </div>

      {errors.api && (
        <div className="text-sm font-semibold text-red-600">
          {errors.api[0]}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-gray-700">
              Total de Usuários
            </h3>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="font-bold text-2xl text-gray-900">
            {count.totalUsers}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-gray-700">
              Receitas Totais
            </h3>
            <TrendingUp className="w-4 h-4 text-green-600" />
          </div>
          <div className="font-bold text-2xl text-green-600">
            R$ {formatter.format(count.income)}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-gray-700">
              Despesas Totais
            </h3>
            <TrendingDown className="w-4 h-4 text-red-600" />
          </div>
          <div className="font-bold text-2xl text-red-600">
            R$ {formatter.format(count.expense)}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-gray-700">Saldo Total</h3>
            <Wallet className="w-4 h-4 text-blue-600" />
          </div>
          <div className="font-bold text-2xl text-blue-600">
            R$ {formatter.format(count.balance)}
          </div>
        </div>
      </div>

      {errors.api && (
        <div className="text-sm text-red-600 font-semibold">
          {errors.api[0]}
        </div>
      )}

      <div className="bg-white shadow rounded-lg">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Usuários e Transações
          </h3>
        </div>
        <div className="p-6">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-225">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                    Usuário
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                    Email
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                    Função
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">
                    Transações
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">
                    Receitas
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">
                    Despesas
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">
                    Saldo
                  </th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((transaction) => (
                  <TransactionItemAdmin
                    key={transaction.id}
                    data={transaction}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
