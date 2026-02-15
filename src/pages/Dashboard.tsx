import { Select } from "../components/Select";
import { Link } from "react-router-dom";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { ExpenseChart } from "../components/ExpenseChart";
import { FinanceBarChart } from "../components/FinanceBarChat";

export function Dashboard() {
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
        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium text-gray-700">Receita</h3>
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <div className="text-2xl text-green-600 font-bold">R$ 2.000,00</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium text-gray-700">Despesa</h3>
              <TrendingDown className="w-4 h-4 text-red-600" />
            </div>
            <div className="text-2xl text-red-600 font-bold">R$ 2.000,00</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-medium text-gray-700">Saldo</h3>
              <Wallet className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl text-blue-600 font-bold">R$ 2.000,00</div>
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
              <ExpenseChart />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Receitas vs Despesas
              </h3>
            </div>
            <div className="p-6">
              <FinanceBarChart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
