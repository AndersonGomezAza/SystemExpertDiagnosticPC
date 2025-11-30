import express from "express";
import { crearSintoma, obtenerSintoma, obtenerSintomas, actualizarSintoma, eliminarSintoma } from "../controllers/sintomaController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, crearSintoma);
router.get("/", obtenerSintomas);
router.put("/:id", authMiddleware, actualizarSintoma);
router.get("/:id", authMiddleware, obtenerSintoma); 
router.delete("/:id", authMiddleware, eliminarSintoma);

export default router;