import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { UserPlus } from "lucide-react";
import { z, ZodError } from "zod";
import { AxiosError } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

const SignUpSchema = z
  .object({
    name: z.string().min(3, { message: "Informe um nome válido!" }),
    email: z
      .string()
      .email({ message: "Informe um endereço de email válido!" }),
    password: z
      .string()
      .min(6, { message: "Informe uma senha com no mínimo 6 dígitos!" }),
    confirmPassword: z.string({ message: "Confirme a senha!" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas são diferentes!",
    path: ["confirmPassword"],
  });

export function SignUp() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const data = SignUpSchema.parse({
        name,
        email,
        password,
        confirmPassword,
      });

      await api.post("/users", data);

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

      setFormErrors({ api: ["Não foi possível cadastrar!"] });
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <Input
        legend="Nome"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {formErrors.name && (
        <span className="text-sm font-semibold text-red-600">
          {formErrors.name[0]}
        </span>
      )}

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

      <Input
        legend="Confirme a senha"
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      {formErrors.confirmPassword && (
        <span className="text-sm font-semibold text-red-600">
          {formErrors.confirmPassword[0]}
        </span>
      )}

      {formErrors.api && (
        <span className="text-sm font-semibold text-red-600">
          {formErrors.api[0]}
        </span>
      )}

      <Button type="submit">
        <UserPlus className="w-4 h-4" />
        Criar Conta
      </Button>
      <div className="text-center font-semibold text-gray-600 hover:text-gray-900 text-sm">
        <Link to="/">Login</Link>
      </div>
    </form>
  );
}
