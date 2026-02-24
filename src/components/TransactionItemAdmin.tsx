import type { TransactionItemAdminProps } from "../dtos/transaction";
import { formatter } from "../utils/format";

type Props = React.ComponentProps<"tr"> & {
  data: TransactionItemAdminProps;
};

export function TransactionItemAdmin({ data, ...rest }: Props) {
  return (
    <>
      <tr
        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
        {...rest}
      >
        <td className="py-3 px-4 text-sm font-medium text-gray-900">
          {data.user}
        </td>
        <td className="py-3 px-4 text-sm text-gray-600">{data.email}</td>
        <td className="py-3 px-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {data.role === "admin" ? "Admin" : "User"}
          </span>
        </td>
        <td className="py-3 px-4 text-sm text-right text-gray-900">
          {data.transactionsCount}
        </td>
        <td className="py-3 px-4 text-sm text-right text-green-600 font-medium">
          R$ {formatter.format(data.income)}
        </td>
        <td className="py-3 px-4 text-sm text-right text-red-600 font-medium">
          R$ {formatter.format(data.expense)}
        </td>
        <td className="py-3 px-4 text-sm text-right text-green-600 font-medium">
          R$ {formatter.format(data.balance)}
        </td>
      </tr>
    </>
  );
}
