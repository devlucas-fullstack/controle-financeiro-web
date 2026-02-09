import { Link } from "react-router-dom";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { LogIn } from "lucide-react";

export function SignIn() {
  return (
    <form className="space-y-4">
      <Input legend="Email" type="email" />
      <Input legend="Senha" type="password" />
      <Button type="submit">
        <LogIn className="w-4 h-4" />
        Entrar
      </Button>
      <div className="text-center font-semibold text-gray-600 hover:text-gray-900 text-sm">
        <Link to="/signup">Cadastrar</Link>
      </div>
    </form>
  );
}
