import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [sintomas, setSintomas] = useState([]);
  const [seleccionados, setSeleccionados] = useState([]);
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);

  // Cargar síntomas al iniciar Dashboard
  useEffect(() => {
    const cargarSintomas = async () => {
      try {
        const { data } = await api.get("/sintomas");
        setSintomas(data);
      } catch (error) {
        console.error("Error cargando síntomas:", error);
      }
    };

    cargarSintomas();
  }, []);

  const toggleSintoma = (nombre) => {
    if (seleccionados.includes(nombre)) {
      setSeleccionados(seleccionados.filter((s) => s !== nombre));
    } else {
      setSeleccionados([...seleccionados, nombre]);
    }
  };

  const limpiarSintomas = () => {
    setSeleccionados([]); // Vacía todos los síntomas seleccionados
  };

  const generarDiagnostico = async () => {
    if (seleccionados.length === 0) {
      alert("Selecciona al menos un síntoma");
      return;
    }

    try {
      setCargando(true);

      const { data } = await api.post("/diagnosticos", {
        sintomas: seleccionados,
      });

      setResultado(data);
    } catch (error) {
      console.error("Error generando diagnóstico:", error);
      alert("Error generando diagnóstico");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <div className="dashboard-page">
          <h1 className="dashboard-title">Diagnóstico del Equipo</h1>

          <p className="dashboard-subtitle">
            Selecciona los síntomas del equipo para generar un diagnóstico:
          </p>

          <div className="symptoms-grid">
            {sintomas.map((s) => (
              <label key={s._id} className="symptom-card">
                <input
                  type="checkbox"
                  checked={seleccionados.includes(s.nombre)}
                  onChange={() => toggleSintoma(s.nombre)}
                />
                <span>{s.nombre}</span>
              </label>
            ))}
          </div>

          <button
            onClick={generarDiagnostico}
            disabled={cargando}
            className="diagnostico-btn"
          >
            {cargando ? "Procesando..." : "Generar Diagnóstico"}
          </button>

          <button
            onClick={limpiarSintomas}
            className="limpiar-btn"
          >
            Limpiar Síntomas
          </button>

          {resultado && (
            <div className="resultado-card">
              <h2>Resultado del Diagnóstico</h2>
              <p><strong>Síntomas:</strong> {resultado.sintomas.join(", ")}</p>
              <p><strong>Diagnóstico:</strong> {resultado.resultado}</p>
              <p><strong>Fecha:</strong> {new Date(resultado.fecha).toLocaleString()}</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
