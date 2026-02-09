import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { UserPlus } from "lucide-react";

export function SignUp() {
  return (
    <form className="space-y-4">
      <Input legend="Nome" type="text" />
      <Input legend="Email" type="email" />
      <Input legend="Senha" type="password" />
      <Input legend="Confirme a senha" type="password" />
      <Button>
        <UserPlus className="w-4 h-4" />
        Criar Conta
      </Button>
      <div className="text-center font-semibold text-gray-600 hover:text-gray-900 text-sm">
        <Link to="/">Login</Link>
      </div>
    </form>
  );
}
