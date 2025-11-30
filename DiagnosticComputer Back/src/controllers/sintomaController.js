import Sintoma from "../models/Sintoma.js";

export const crearSintoma = async (req, res) => {
  try {
    const sintoma = await Sintoma.create(req.body);
    res.json(sintoma);
  } catch (error) {
    res.status(500).json({ msg: "Error al crear síntoma" });
  }
};

export const obtenerSintomas = async (req, res) => {
  try {
    const sintomas = await Sintoma.find();
    res.json(sintomas);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener síntomas" });
  }
};

export const actualizarSintoma = async (req, res) => {
  try {
    const sintoma = await Sintoma.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(sintoma);
  } catch (error) {
    res.status(500).json({ msg: "Error al actualizar síntoma" });
  }
};

export const eliminarSintoma = async (req, res) => {
  try {
    await Sintoma.findByIdAndDelete(req.params.id);
    res.json({ msg: "Síntoma eliminado" });
  } catch (error) {
    res.status(500).json({ msg: "Error al eliminar síntoma" });
  }
};

export const obtenerSintoma = async (req, res) => {
  try {
    const sintoma = await Sintoma.findById(req.params.id);

    if (!sintoma) {
      return res.status(404).json({ msg: "Síntoma no encontrado" });
    }

    res.json(sintoma);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener el síntoma" });
  }
};