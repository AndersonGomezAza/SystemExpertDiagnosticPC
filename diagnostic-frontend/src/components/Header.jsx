import "../styles/header.css";
import { useAuth } from "../hooks/useAuth";

export default function Header() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <div className="header">
      <h1>Bienvenido, {user?.nombre}</h1>
      <button onClick={handleLogout}>Cerrar sesión</button>
    </div>
  );
}
