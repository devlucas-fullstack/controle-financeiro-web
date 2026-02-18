import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Input } from "../components/Input";
import { Select } from "../components/Select";
import { z, ZodError } from "zod";
import { AxiosError } from "axios";
import { api } from "../services/api";

const CreateTransactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  description: z.string().min(3, { message: "Informe uma descrição!" }),
  amount: z.number({ message: "Informe um valor!" }),
  category: z.string({ message: "Informe uma categoria!" }),
  date: z.string({ message: "Infome uma data!" }),
});

export function CreateTransaction() {
  const [type, setType] = useState<"income" | "expense">("income");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState<number>();
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});

  const navigate = useNavigate();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const data = CreateTransactionSchema.parse({
        type,
        description,
        amount,
        category,
        date,
      });

      await api.post("/transactions", data);
      navigate("/");
    } catch (error) {
      if (error instanceof ZodError) {
        const { fieldErrors } = error.flatten();
        setFormErrors(fieldErrors);
        return;
      }

      if (error instanceof AxiosError) {
        setFormErrors({
          api: [error.response?.data.message || "Erro no servidor!"],
        });
        return;
      }

      setFormErrors({ api: ["Não foi possível criar uma nova transação!"] });
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl text-gray-900 font-semibold">
            Nova Transação
          </h2>
          <button
            onClick={() => navigate(-1)}
            className="text-gray-500 cursor-pointer"
          >
            ✕
          </button>
        </div>
        <form className="p-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo
            </label>

            <div className="flex gap-2">
              <label className="flex-1">
                <input
                  type="radio"
                  name="type"
                  value="income"
                  checked={type === "income"}
                  onChange={(e) => setType(e.target.value as "income")}
                  className="hidden"
                />

                <div
                  className={`py-2 px-4 rounded-md text-sm font-medium transition-colors border text-center cursor-pointer
            ${
              type === "income"
                ? "bg-green-50 text-green-700 border-green-300"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
            }`}
                >
                  Receita
                </div>
              </label>

              <label className="flex-1">
                <input
                  type="radio"
                  name="type"
                  value="expense"
                  checked={type === "expense"}
                  onChange={(e) => setType(e.target.value as "expense")}
                  className="hidden"
                />

                <div
                  className={`py-2 px-4 rounded-md text-sm font-medium transition-colors border text-center cursor-pointer
            ${
              type === "expense"
                ? "bg-red-50 text-red-700 border-red-300"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
            }`}
                >
                  Despesa
                </div>
              </label>
            </div>
          </div>
          <Input
            required
            type="text"
            legend="Descrição"
            placeholder="Ex: Salário, Aluguel, Alimentação"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {formErrors.description && (
            <span className="text-sm font-semibold text-red-600">
              {formErrors.description[0]}
            </span>
          )}

          <Input
            required
            legend="Valor (R$)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
          />

          {formErrors.amount && (
            <span className="text-sm font-semibold text-red-600">
              {formErrors.amount[0]}
            </span>
          )}

          <Select
            required
            legend="Categoria"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {type === "expense" ? (
              <>
                <option value="food">Alimentação</option>
                <option value="accommodation">Hospedagem</option>
                <option value="transport">Transporte</option>
                <option value="education">Educação</option>
                <option value="accounts">Contas</option>
                <option value="health">Saúde</option>
                <option value="leisure">Lazer</option>
                <option value="shopping">Compras</option>
                <option value="others">Outros</option>
              </>
            ) : (
              <>
                <option value="salary">Salário</option>
                <option value="freelance">Freelance</option>
                <option value="investments">Investimento</option>
                <option value="bonus">Bônus</option>
                <option value="others">Outros</option>
              </>
            )}
          </Select>

          {formErrors.category && (
            <span className="text-sm font-semibold text-red-600">
              {formErrors.category[0]}
            </span>
          )}

          <Input
            required
            type="date"
            legend="Data"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {formErrors.date && (
            <span className="text-sm font-semibold text-red-600">
              {formErrors.date[0]}
            </span>
          )}

          {formErrors.api && (
            <span className="text-sm font-semibold text-red-600">
              {formErrors.api[0]}
            </span>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors font-medium cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              onClick={() => navigate("/")}
              className="flex-1 px-4 py-2 border border-gray-300 bg-blue-600 rounded-md text-white hover:bg-blue-700 transition-colors font-medium cursor-pointer"
            >
              Adicionar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
