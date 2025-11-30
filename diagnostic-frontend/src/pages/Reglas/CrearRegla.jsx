import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function CrearRegla() {
  const [condiciones, setCondiciones] = useState("");
  const [conclusion, setConclusion] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/reglas", {
        condiciones: condiciones.split(",").map(c => c.trim()),
        conclusion
      });

      navigate("/reglas");
    } catch (error) {
      console.error("Error creando regla:", error);
    }
  };

  return (
    <div>
      <h1>Crear Regla</h1>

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

        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}
