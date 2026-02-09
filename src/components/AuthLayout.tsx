import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100  p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg overflow-hidden py-8 px-6">
        <div className="text-center border-b pb-6 border-gray-200">
          <h4
            data-slot="card-title"
            className="text-2xl font-bold text-gray-900"
          >
            Controle Financeiro
          </h4>
          <p
            data-slot="card-description"
            className="text-sm text-gray-600 mt-1"
          >
            Gerencie sua finanças pessoais
          </p>
        </div>
        <div className="p-6">
          <Outlet />
        </div>
        <div className="text-center font-semibold text-gray-600 hover:text-gray-900 text-sm">
          <Link to="/signup">Cadastrar</Link>
        </div>
      </div>
    </div>
  );
}
