import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate, useParams } from "react-router-dom";

export default function EditarRegla() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [condiciones, setCondiciones] = useState("");
  const [conclusion, setConclusion] = useState("");

  useEffect(() => {
    cargarRegla();
  }, []);

  const cargarRegla = async () => {
    try {
      const res = await api.get(`/reglas/${id}`);

      setCondiciones(res.data.condiciones.join(", "));
      setConclusion(res.data.conclusion);

    } catch (err) {
      console.error("Error cargando regla:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/reglas/${id}`, {
        condiciones: condiciones.split(",").map(c => c.trim()),
        conclusion
      });

      navigate("/reglas");

    } catch (err) {
      console.error("Error actualizando regla:", err);
    }
  };

  return (
    <div>
      <h1>Editar Regla</h1>

      <form onSubmit={handleSubmit}>
        
        <div>
          <label>Condiciones (separadas por coma):</label>
          <input
            value={condiciones}
            onChange={(e) => setCondiciones(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Conclusión:</label>
          <input
            value={conclusion}
            onChange={(e) => setConclusion(e.target.value)}
            required
          />
        </div>

        <button type="submit">Actualizar</button>
      </form>
    </div>
  );
}
