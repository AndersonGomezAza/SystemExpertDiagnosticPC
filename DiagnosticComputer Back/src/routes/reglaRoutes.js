import express from "express";
import { crearRegla, obtenerReglas, actualizarRegla, eliminarRegla } from "../controllers/reglaController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, crearRegla);
router.get("/", obtenerReglas);
router.put("/:id", authMiddleware, actualizarRegla);
router.delete("/:id", authMiddleware, eliminarRegla);

export default router;
