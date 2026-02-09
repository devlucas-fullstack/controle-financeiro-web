import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { LogIn } from "lucide-react";

export function SignIn() {
  return (
    <form className="space-y-4">
      <Input legend="Email" />
      <Input legend="Senha" />
      <Button type="submit">
        <LogIn className="w-4 h-4" />
        Entrar
      </Button>
    </form>
  );
}
