import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import ReglaItem from "../../components/ReglaItem";
import "../../styles/reglas.css";

export default function ListaReglas() {
  const [reglas, setReglas] = useState([]);

  useEffect(() => {
    fetchReglas();
  }, []);

  const fetchReglas = async () => {
    try {
      const res = await api.get("/reglas");
      setReglas(res.data);
    } catch (err) {
      console.error("Error cargando reglas:", err);
    }
  };

  const deleteRegla = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar esta regla?")) return;

    try {
      await api.delete(`/reglas/${id}`);
      fetchReglas();
    } catch (err) {
      console.error("Error eliminando regla:", err);
    }
  };

  return (
    <div className="reglas-container">

      <div className="reglas-header">
        <h1 className="titulo-reglas">📘 Reglas del Sistema</h1>

        <Link to="/reglas/crear">
          <button className="btn-nuevo-regla">+ Crear Regla</button>
        </Link>
      </div>

      <div className="reglas-scroll">
        {reglas.length === 0 ? (
          <p>No hay reglas registradas.</p>
        ) : (
          <div className="reglas-grid">
            {reglas.map((regla) => (
              <ReglaItem
                key={regla._id}
                regla={regla}
                onDelete={deleteRegla}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
