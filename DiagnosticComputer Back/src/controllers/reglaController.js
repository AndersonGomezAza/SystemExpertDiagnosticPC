import Regla from "../models/Regla.js";

export const crearRegla = async (req, res) => {
  try {
    const regla = await Regla.create(req.body);
    res.json(regla);
  } catch (error) {
    res.status(500).json({ msg: "Error al crear regla" });
  }
};

export const obtenerReglas = async (req, res) => {
  try {
    const reglas = await Regla.find();
    res.json(reglas);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener reglas" });
  }
};

export const actualizarRegla = async (req, res) => {
  try {
    const regla = await Regla.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(regla);
  } catch (error) {
    res.status(500).json({ msg: "Error al actualizar regla" });
  }
};

export const eliminarRegla = async (req, res) => {
  try {
    await Regla.findByIdAndDelete(req.params.id);
    res.json({ msg: "Regla eliminada" });
  } catch (error) {
    res.status(500).json({ msg: "Error al eliminar regla" });
  }
};
