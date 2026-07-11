import { Link, Outlet } from "react-router-dom";
import { useAuth } from "@/components/auth/useAuth";

export const Layout = () => {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <div className="flex gap-4">
          <Link to="/products">Productos</Link>
          <Link to="/products/new"> Crear productos</Link>

        </div>
        <button onClick={logout}> Cerrar Sesion </button>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};