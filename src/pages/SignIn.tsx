import { Link } from "react-router-dom";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { LogIn } from "lucide-react";
import { z, ZodError } from "zod";
import { AxiosError } from "axios";
import { useState } from "react";
import { useAuth } from "../hooks/auth";
import { api } from "../services/api";

const SignInSchema = z.object({
  email: z.string().email({ message: "Informe um email válido!" }),
  password: z
    .string()
    .trim()
    .min(6, { message: "Informe uma senha com no mínimo 6 dígitos!" }),
});

export function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});

  const { save } = useAuth();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const data = SignInSchema.parse({
        email,
        password,
      });

      const response = await api.post("/sessions", data);
      save(response.data);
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

      setFormErrors({ api: ["Não foi possível entrar!"] });
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <Input
        legend="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {formErrors.email && (
        <span className="text-sm font-semibold text-red-600">
          {formErrors.email[0]}
        </span>
      )}

      <Input
        legend="Senha"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {formErrors.password && (
        <span className="text-sm font-semibold text-red-600">
          {formErrors.password[0]}
        </span>
      )}

      {formErrors.api && (
        <span className="text-sm font-semibold text-red-600">
          {formErrors.api[0]}
        </span>
      )}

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
