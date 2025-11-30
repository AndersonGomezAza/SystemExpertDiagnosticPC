import express from "express";
import { crearDiagnostico, obtenerDiagnosticos, obtenerDiagnosticosUsuario } from "../controllers/diagnosticoController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, crearDiagnostico);
router.get("/", authMiddleware, obtenerDiagnosticos);
router.get("/usuario", authMiddleware, obtenerDiagnosticosUsuario);

export default router;
