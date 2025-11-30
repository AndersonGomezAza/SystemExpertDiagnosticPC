import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import conectarDB from "./src/config/db.js";

import usuarioRoutes from "./src/routes/usuarioRoutes.js";
import sintomaRoutes from "./src/routes/sintomasRoutes.js";
import reglaRoutes from "./src/routes/reglaRoutes.js";
import diagnosticoRoutes from "./src/routes/diagnosticoRoutes.js";

dotenv.config();
conectarDB();

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/sintomas", sintomaRoutes);
app.use("/api/reglas", reglaRoutes);
app.use("/api/diagnosticos", diagnosticoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));
