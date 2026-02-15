export function TransactionItemAdmin() {
  return (
    <>
      <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
        <td className="py-3 px-4 text-sm font-medium text-gray-900">
          Administrador
        </td>
        <td className="py-3 px-4 text-sm text-gray-600">admin@test.com</td>
        <td className="py-3 px-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            Admin
          </span>
        </td>
        <td className="py-3 px-4 text-sm text-right text-gray-900">0</td>
        <td className="py-3 px-4 text-sm text-right text-green-600 font-medium">
          R$&nbsp;0,00
        </td>
        <td className="py-3 px-4 text-sm text-right text-red-600 font-medium">
          R$&nbsp;0,00
        </td>
        <td className="py-3 px-4 text-sm text-right text-green-600 font-medium">
          R$&nbsp;0,00
        </td>
      </tr>
    </>
  );
}
