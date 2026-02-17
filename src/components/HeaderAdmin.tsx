import { Shield } from "lucide-react";
import { LogOut } from "lucide-react";
import { useAuth } from "../hooks/auth";

export function HeaderAdmin() {
  const { session, remove } = useAuth();

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-700 text-white rounded-lg">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Painel Administrativo
          </h1>
          <p className="text-gray-600">Bem-vindo, {session?.user.name}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
          ADMIN
        </span>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-md text-gray-700 transition-colors font-medium border border-gray-300 cursor-pointer bg-gray-50 hover:bg-gray-100"
          onClick={remove}
        >
          <LogOut className="w-4 h-4" /> Sair
        </button>
      </div>
    </div>
  );
}
