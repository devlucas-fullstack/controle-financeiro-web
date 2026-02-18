import { TrendingUp, TrendingDown, Trash2 } from "lucide-react";
import type { TransactionItemProps } from "../dtos/transaction";
import {
  formatTransactionType,
  formatDate,
  formatCategory,
} from "../utils/format";

type Props = React.ComponentProps<"tr"> & {
  data: TransactionItemProps;
  onRemove: (id: string) => void;
};

export function TransactionItem({ data, onRemove, ...rest }: Props) {
  return (
    <>
      <tr
        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
        {...rest}
      >
        <td className="py-3 px-4 text-sm text-gray-900">
          {formatDate(data.date)}
        </td>
        <td className="py-3 px-4 text-sm font-medium text-gray-900">
          {data.description}
        </td>
        <td className="py-3 px-4 text-sm text-gray-600">
          {formatCategory(data.category)}
        </td>
        <td className="py-3 px-4">
          <div className="flex items-center gap-2">
            {data.type === "income" ? (
              <>
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">
                  {formatTransactionType(data.type)}
                </span>
              </>
            ) : (
              <>
                <TrendingDown className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-600 font-medium">
                  Despesa
                </span>
              </>
            )}
          </div>
        </td>
        <td className="py-3 px-4 text-sm font-semibold text-right text-green-600">
          R$ {data.amount}
        </td>
        <td className="py-3 px-4 text-right">
          <div
            className="inline-flex items-center gap-1 text-red-600 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition-colors cursor-pointer"
            onClick={() => onRemove(data.id)}
          >
            <Trash2 className="w-4 h-4 text-red-600" />
            <span className="text-sm">Excluir</span>
          </div>
        </td>
      </tr>
      {/*<tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
        <td className="py-3 px-4 text-sm text-gray-900">15/02/2026</td>
        <td className="py-3 px-4 text-sm font-medium text-gray-900">Uber</td>
        <td className="py-3 px-4 text-sm text-gray-600">Transporte</td>
        <td className="py-3 px-4">
          <div className="flex items-center gap-2"></div>
        </td>
        <td className="py-3 px-4 text-sm font-semibold text-right text-red-600">
          R$ 80,00
        </td>
        <td className="py-3 px-4 text-right">
          <div className="inline-flex items-center gap-1 text-red-600 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded transition-colors cursor-pointer">
            <Trash2 className="w-4 h-4 text-red-600" />
            <span className="text-sm">Excluir</span>
          </div>
        </td>
      </tr>*/}
    </>
  );
}
