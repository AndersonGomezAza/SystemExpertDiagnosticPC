import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/sintomas.css";

export default function SintomaItem({ sintoma, recargar }) {
  const eliminar = async () => {
    if (!confirm("¿Seguro de eliminar este síntoma?")) return;

    try {
      const token = localStorage.getItem("token");
      await api.delete(`/sintomas/${sintoma._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      recargar();
    } catch (error) {
      console.log("Error eliminando síntoma:", error);
    }
  };

  return (
    <div className="card-sintoma">
      <h3 className="card-sintoma-titulo">{sintoma.nombre}</h3>

      <div className="card-sintoma-acciones">
        <Link to={`/sintomas/editar/${sintoma._id}`} className="btn-card-editar">
          ✏️ Editar
        </Link>

        <button className="btn-card-eliminar" onClick={eliminar}>
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
}
