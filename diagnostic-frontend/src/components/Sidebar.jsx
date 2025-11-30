import "../styles/sidebar.css";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>PC diagnostic</h2>

      <nav>
        <Link to="/">🏠 Inicio</Link>
        <Link to="/sintomas">🧑‍⚕️ Síntomas</Link>
        <Link to="/reglas">🗒️ Reglas</Link>
      </nav>
    </div>
  );
}
