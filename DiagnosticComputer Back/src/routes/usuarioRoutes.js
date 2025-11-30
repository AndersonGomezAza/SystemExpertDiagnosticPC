import express from "express";
import { registrar, login, perfil } from "../controllers/usuarioController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", registrar);
router.post("/login", login);
router.get("/perfil", authMiddleware, perfil);

export default router;
