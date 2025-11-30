import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("🚀 API del Sistema Experto funcionando");
});

export default app;