import Diagnostico from "../models/Diagnostico.js";
import Regla from "../models/Regla.js";

// 🧠 Evaluar reglas con coincidencia parcial (mejor regla gana)
const inferirDiagnostico = (sintomasEntrada, reglas) => {
  let mejorRegla = null;
  let maxCoincidencias = 0;

  for (let regla of reglas) {
    const coincidencias = regla.sintomas.filter(s => sintomasEntrada.includes(s)).length;

    if (coincidencias > maxCoincidencias) {
      maxCoincidencias = coincidencias;
      mejorRegla = regla;
    }
  }

  if (!mejorRegla || maxCoincidencias === 0) {
    return "No se encontró un diagnóstico";
  }

  const porcentaje = maxCoincidencias / mejorRegla.sintomas.length;

  if (porcentaje < 0.32) {
    return "No se encontró un diagnóstico";
  }

  return mejorRegla.diagnostico;
};

export const crearDiagnostico = async (req, res) => {
  try {
    const { sintomas } = req.body;

    const reglas = await Regla.find();

    const resultado = inferirDiagnostico(sintomas, reglas);

    const diagnostico = await Diagnostico.create({
      usuario: req.usuario._id,
      sintomas,
      resultado,
    });

    res.json(diagnostico);
  } catch (error) {
    console.error("❌ Error generando diagnóstico:", error);
    res.status(500).json({ msg: "Error al generar diagnóstico" });
  }
};

export const obtenerDiagnosticos = async (req, res) => {
  try {
    const diagnosticos = await Diagnostico.find().populate(
      "usuario",
      "nombre email"
    );
    res.json(diagnosticos);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener diagnósticos" });
  }
};

export const obtenerDiagnosticosUsuario = async (req, res) => {
  try {
    const diagnosticos = await Diagnostico.find({ usuario: req.usuario._id });
    res.json(diagnosticos);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener diagnósticos del usuario" });
  }
};
