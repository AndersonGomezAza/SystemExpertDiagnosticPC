import Usuario from "../models/Usuario.js";
import jwt from "jsonwebtoken";

const generarJWT = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

export const registrar = async (req, res) => {
  const { nombre, email, password } = req.body;
  try {
    const existeUsuario = await Usuario.findOne({ email });
    if (existeUsuario) return res.status(400).json({ msg: "Usuario ya registrado" });

    const usuario = await Usuario.create({ nombre, email, password });
    res.json({ _id: usuario.id, nombre: usuario.nombre, email: usuario.email, token: generarJWT(usuario.id) });
  } catch (error) {
    res.status(500).json({ msg: "Error al registrar usuario" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const usuario = await Usuario.findOne({ email });
    if (!usuario || !(await usuario.comprobarPassword(password))) {
      return res.status(401).json({ msg: "Credenciales incorrectas" });
    }
    res.json({ _id: usuario.id, nombre: usuario.nombre, email: usuario.email, token: generarJWT(usuario.id) });
  } catch (error) {
    res.status(500).json({ msg: "Error en login" });
  }
};

export const perfil = async (req, res) => {
  res.json(req.usuario);
};
