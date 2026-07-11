import type { ApiError } from "@/services/api";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import type { AxiosError } from "axios";
import { useAuth } from "@/components/auth/useAuth";
import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ username, password });
      navigate("/products");
    } catch (err) {
      const axiosError = err as AxiosError<ApiError>;
      setError(axiosError.response?.data?.error ?? "Error al iniciar sesion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle> Iniciar Sesion</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="flex flex-col gap-4">
          {error && <p className="text-red-600 text-sm">{error}</p>}


          <div className="flex flex-col gap-2">
            <label htmlFor="name">Usuario</label>
            <Input
              id="name"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

         

        <div className="flex flex-col gap-2">
            <label htmlFor="password">Contraseña</label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>


        </CardContent>
        <CardFooter className="flex flex-col gap-3">
            <Button type= "submit" disabled={loading} className="w-full">
                {loading? "Ingresando...":"Ingresar"}
            </Button>
            <Link to=  "/register" className="text-sm text-blue-600 text-center">
            No tienes cuenta? Registrate </Link>
        </CardFooter>
      </form>
    </Card>
  );
};


export default Login;
