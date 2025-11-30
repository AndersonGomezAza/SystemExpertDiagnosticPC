// seed.js
import mongoose from "mongoose";
import fs from "fs";
import dotenv from "dotenv";
import Sintoma from "../models/Sintoma.js";
import Regla from "../models/Regla.js";

dotenv.config();

// Cargar datos manualmente desde los JSON
const sintomas = JSON.parse(fs.readFileSync('./sintomas.json',{encoding: 'utf-8'}));
const reglas = JSON.parse(fs.readFileSync("./reglas.json",{encoding: 'utf-8'}));

// Conectar a Mongo
mongoose.connect("mongodb://127.0.0.1:27017/sistema_experto");

const seed = async () => {
  try {
    // Limpiar colecciones
    await Sintoma.deleteMany({});
    await Regla.deleteMany({});
    console.log("🗑️ Colecciones limpiadas");

    // Insertar síntomas
    await Sintoma.insertMany(sintomas);
    console.log("✅ Síntomas insertados");

    // Insertar reglas
    await Regla.insertMany(reglas);
    console.log("✅ Reglas insertadas");

    mongoose.connection.close();
  } catch (error) {
    console.error("❌ Error al insertar:", error);
    mongoose.connection.close();
  }
};

seed();
