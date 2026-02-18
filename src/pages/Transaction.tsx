import { Select } from "../components/Select";
import { NavLink } from "react-router-dom";
import { TransactionItem } from "../components/TransactionItem";
import { useState } from "react";
import { useEffect } from "react";
import { useAuth } from "../hooks/auth";
import { AxiosError } from "axios";
import { api } from "../services/api";
import type { TransactionItemProps } from "../dtos/transaction";

export function Transaction() {
  const { session } = useAuth();

  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [transactions, setTransactions] = useState<TransactionItemProps[]>([]);

  async function fetchTransactions() {
    try {
      const response = await api.get("/transactions");
      setTransactions(response.data);
    } catch (error) {
      if (error instanceof AxiosError) {
        setErrors({
          api: [error.response?.data.message || "Erro no servidor!"],
        });
        return;
      }
    }
  }

  async function removeTransaction(id: string) {
    try {
      await api.delete(`/transactions/${id}`);
      fetchTransactions();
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
  }, [session]);

  return (
    <div>
      <div className="mb-6">
        <div className="bg-white rounded-lg shadow p-4 ">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="flex-1 min-w-50">
                <Select legend="Mês">
                  <option value="">Todos os meses</option>
                  <option value="">Janeiro</option>
                  <option value="">Fevereiro</option>
                  <option value="">Março</option>
                  <option value="">Abril</option>
                  <option value="">Maio</option>
                  <option value="">Junho</option>
                  <option value="">Julho</option>
                  <option value="">Agosto</option>
                  <option value="">Setembro</option>
                  <option value="">Outubro</option>
                  <option value="">Novembro</option>
                  <option value="">Dezembro</option>
                </Select>
              </div>
              <div className="flex-1 min-w-37.5">
                <Select legend="Ano">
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
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/transactions"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            Transações
          </NavLink>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Transações</h3>
          </div>

          {errors.api && (
            <span className="text-sm font-semibold text-red-600">
              {errors.api[0]}
            </span>
          )}

          <div className="p-6">
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-225">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                      Data
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                      Descrição
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                      Categoria
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                      Tipo
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">
                      Valor
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">
                      Ações
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((transaction) => (
                    <TransactionItem
                      key={transaction.id}
                      data={transaction}
                      onRemove={removeTransaction}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
