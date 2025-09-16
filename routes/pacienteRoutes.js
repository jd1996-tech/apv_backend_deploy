import express from "express"; // Primero se importa express
import { agregarPaciente, obtenerPacientes, obtenerPaciente, actualizarPaciente, eliminarPaciente } from "../controllers/PacienteController.js";
import verificarAutenticacion from "../middleware/authMiddleware.js";
const router = express.Router(); // Se crea un objeto de express.router

//Rutas

router.route("/").post(verificarAutenticacion, agregarPaciente).get(verificarAutenticacion, obtenerPacientes);

router.route("/paciente/:id")
    .get(verificarAutenticacion, obtenerPaciente)
    .put(verificarAutenticacion, actualizarPaciente)
    .delete(verificarAutenticacion, eliminarPaciente)

export default router;