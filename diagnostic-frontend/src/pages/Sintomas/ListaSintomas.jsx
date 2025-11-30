import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";
import SintomaItem from "../../components/SintomaItem";
import "../../styles/sintomas.css";

export default function ListaSintomas() {
  const [sintomas, setSintomas] = useState([]);

  const cargarSintomas = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await api.get("/sintomas", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSintomas(data);
    } catch (error) {
      console.log("Error cargando síntomas:", error);
    }
  };

  useEffect(() => {
    cargarSintomas();
  }, []);

  return (
    <div className="sintomas-container">
      {/* Encabezado */}
      <div className="sintomas-header">
        <h1 className="titulo-sintomas">📋 Síntomas del Sistema</h1>

        <Link className="btn-nuevo-sintoma" to="/sintomas/crear">
          Nuevo Síntoma
        </Link>
      </div>

      {/* GRID de tarjetas */}
      {sintomas.length === 0 ? (
        <p className="texto-vacio">No hay síntomas registrados.</p>
      ) : (
        <div className="grid-sintomas">
          {sintomas.map((sintoma) => (
            <SintomaItem
              key={sintoma._id}
              sintoma={sintoma}
              recargar={cargarSintomas}
            />
          ))}
        </div>
      )}
    </div>
  );
}
