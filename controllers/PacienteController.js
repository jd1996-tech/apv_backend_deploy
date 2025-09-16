import Paciente from "../models/Paciente.js";
import Veterinario from "../models/Veterinario.js";


const agregarPaciente = async (req, res) => {

    const paciente = new Paciente(req.body);

    // Obtiene el id del veterinario atraves del middleware que lo que hace es verificar la validez del JWT Token
    paciente.idVeterinario = req.usuario._id;

    try {
        // Guardar el paciente
        const pacienteAlmacenado = await paciente.save();
        console.log(pacienteAlmacenado);
        res.json(pacienteAlmacenado);
    } catch (error) {
        console.log(error);
    }
}


// Controlador para obtener todos los pacientes
const obtenerPacientes = async (req, res) => {
    const idVeterinario = req.usuario._id;

    const pacientes = await Paciente.find().where("idVeterinario").equals(idVeterinario);

    res.json(pacientes);
}

// Controlador para ver un paciente
const obtenerPaciente = async (req, res) => {
    // Obtener el id  
    const { id } = req.params;

    // Obtener la información del paciente
    const paciente = await Paciente.findById(id);

    // Si no se encuentra el paciente, se manda un mensaje
    if (!paciente) {
        res.status(404).json({ msg: "No Encontrado" });
    }

    // Comprobar si el paciente le pertenece al veterinario 
    if (paciente.idVeterinario.toString() !== req.usuario._id.toString()) {
        res.json({ msg: "Acción no válida" });
    }

    // Si todo esta correcto, mostrar al paciente
    if (paciente) {
        res.json(paciente);
    }



}

// Controlador para actualizar un paciente
const actualizarPaciente = async (req, res) => {
    // Obtener el id del paciente
    const { id } = req.params;

    // Obtener la información del paciente
    const paciente = await Paciente.findById(id);

    if (!paciente) {
        res.status(404).json({ msg: "No Encontrado" });
    }

    // Comprobar si el paciente le pertenece al veterinario 
    if (paciente.idVeterinario.toString() !== req.usuario._id.toString()) {
        res.json({ msg: "Acción no válida" });
    }

    // Si todo esta correcto, actualizar al paciente
    if (paciente) {
        // Se almacenan los datos a actualizar
        paciente.nombre = req.body.nombre || paciente.nombre;
        paciente.propietario = req.body.propietario || paciente.propietario;
        paciente.email = req.body.email || paciente.email;
        paciente.fecha = req.body.fecha || paciente.fecha;
        paciente.sintomas = req.body.sintomas || paciente.sintomas;

        try {
            // Se guarda en la base de datos
            const pacienteActualizado = await paciente.save();

            res.json(pacienteActualizado);
        } catch (error) {
            console.log(error);
        }

    }


}

// Controlador para eliminar un paciente 
const eliminarPaciente = async (req, res) => {
    // Obtener el id del paciente
    const { id } = req.params;

    // Obtener la información del paciente
    const paciente = await Paciente.findById(id);

    if (!paciente) {
        res.status(404).json({ msg: "No Encontrado" });
    }

    // Comprobar si el paciente le pertenece al veterinario 
    if (paciente.idVeterinario.toString() !== req.usuario._id.toString()) {
        res.json({ msg: "Acción no válida" });
    }

    // Si todo esta correcto se elimina el paciente
    if (paciente) {
        try {
            await Paciente.findByIdAndDelete(id);
            res.json({ msg: "Paciente Eliminado Correctamente" });
        } catch (error) {
            console.log(error);
        }
    }
}

export {
    agregarPaciente,
    obtenerPacientes,
    obtenerPaciente,
    actualizarPaciente,
    eliminarPaciente
}