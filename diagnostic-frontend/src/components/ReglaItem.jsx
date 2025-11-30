import { Link } from "react-router-dom";
import "../styles/reglas.css";

export default function ReglaItem({ regla, onDelete }) {
  return (
    <div className="regla-card">

      <div className="regla-grid">
        <div>
          <h3 className="regla-label">Síntomas</h3>
          <p className="regla-text">{regla.sintomas.join(", ")}</p>
        </div>

        <div>
          <h3 className="regla-label">Diagnóstico</h3>
          <p className="regla-text">{regla.diagnostico}</p>
        </div>
      </div>

      <div className="regla-actions">
        <Link to={`/reglas/editar/${regla._id}`}>
          <button className="btn-editar">Editar</button>
        </Link>

        <button className="btn-eliminar" onClick={() => onDelete(regla._id)}>
          Eliminar
        </button>
      </div>
    </div>
  );
}
