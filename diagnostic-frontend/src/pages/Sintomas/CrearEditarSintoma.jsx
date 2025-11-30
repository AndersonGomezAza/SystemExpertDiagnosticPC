import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import "../../styles/sintomas.css";

export default function CrearEditarSintoma() {
  const [nombre, setNombre] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const cargarSintoma = async () => {
    try {
      const { data } = await api.get(`/sintomas/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setNombre(data.nombre);
    } catch (error) {
      console.log("Error cargando síntoma:", error);
    }
  };

  useEffect(() => {
    if (id) cargarSintoma();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        await api.put(
          `/sintomas/${id}`,
          { nombre },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await api.post(
          "/sintomas",
          { nombre },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      navigate("/sintomas");
    } catch (error) {
      console.log("Error guardando síntoma:", error);
    }
  };

  return (
    <div className="form-container">
      <h1>{id ? "Editar Síntoma" : "Nuevo Síntoma"}</h1>

      <form onSubmit={handleSubmit} className="form">
        <label>Nombre del síntoma</label>
        <input
          type="text"
          placeholder="Ej: Dolor de cabeza"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <button className="btn btn-primary" type="submit">
          Guardar
        </button>
      </form>
    </div>
  );
}
