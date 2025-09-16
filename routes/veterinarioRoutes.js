import express from "express";
import { registrar, perfil, confirmar, autenticar, resetearPassword, comprobarToken, nuevoPassword, actualizarPerfil, actualizarPassword} from "../controllers/VeterinarioController.js";
import verificarAutenticacion from "../middleware/authMiddleware.js";

const router = express.Router();

// Rutas

// Rutas Publicas
router.post("/", registrar);

router.post("/login", autenticar);

router.get("/confirmar/:token", confirmar);

router.post("/olvide", resetearPassword);
router.get("/reestablecer/:token", comprobarToken );
router.post("/reestablecer/:token", nuevoPassword );

// Rutas Privadas, es necesario hacerlas pasar por un middleware para verificar si estan autenticadas o no
router.get("/perfil", verificarAutenticacion, perfil);
router.put("/actualizar-perfil/:id", verificarAutenticacion, actualizarPerfil);
router.put("/actualizar-password", verificarAutenticacion, actualizarPassword);


export default router;