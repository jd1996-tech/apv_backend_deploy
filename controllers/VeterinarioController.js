import Veterinario from "../models/Veterinario.js";
import generarJWT from "../helpers/generarJWT.js";
import generarId from "../helpers/generarId.js";
import emailRegistro from "../helpers/emailRegistro.js";
import emailRecuperacion from "../helpers/emailOlvidePassword.js";

const registrar = async (req, res) => {
    const { nombre, email } = req.body;

    // Verificar si el usuario ya está registrado 
    const existeUsuario = await Veterinario.findOne({ email });

    if (existeUsuario) {
        const error = new Error("El usuario ya existe");
        return res.status(400).json({ msg: error.message });
    }


    // Si el usuario no está registrado, se guarda en la base de datos
    try {
        // Guardar un Nuevo Veterinario
        const veterinario = new Veterinario(req.body);
        const veterinarioGuardar = await veterinario.save();

        // Enviar el email
        emailRegistro({email, nombre, token: veterinarioGuardar.token});

        res.json(veterinarioGuardar);
    } catch (error) {
        console.error(error);
    }


};

const perfil = (req, res) => {
    // Acceder a la información del usuario
    const { usuario } = req;

    res.json(usuario);
};

// Metodo para confirmar el usuario
const confirmar = async (req, res) => {
    // Capturando el token que viene de la url
    const { token } = req.params;

    // Consultando si el token existe, devolverá todo el documento
    const usuario = await Veterinario.findOne({ token });

    // Si el token no existe, muestra un mensaje de error
    if (!usuario) {
        const error = new Error("Token no válido");
        return res.status(404).json({ msg: error.message });
    }

    try {
        // Se cambia el estado del token y el de confirmar
        usuario.token = null;
        usuario.confirmado = true;

        // Se actualizan los cambios en la base de datos
        await usuario.save();

        // Se muestra un mensaje
        res.json({ msg: "Usuario Confirmado Correctamente" });

    } catch (error) {
        console.error(error);
    }
}

const autenticar = async (req, res) => {
    const { email, password } = req.body;

    // Comprobar que el usuario exista
    const existeUsuario = await Veterinario.findOne({ email });

    if (!existeUsuario) {
        const error = new Error("El usuario no existe");
        return res.status(403).json({ msg: error.message });
    }

    // Comprobar que el usuario esta confirmado

    if (!existeUsuario.confirmado) {
        const error = new Error("El usuario no ha confirmado su cuenta");
        return res.status(403).json({ msg: error.message });
    }

    // Revisar el password
    const validarPassword = await existeUsuario.comprobarPassword(password);

    if (!validarPassword) {
        const error = new Error("El password es incorrecto");
        return res.status(403).json({ msg: error.message });
    }

    // Autenticar al usuario
    res.json({ 
        token: generarJWT(existeUsuario.id) ,
        _id: existeUsuario._id,
        nombre: existeUsuario.nombre,
        email: existeUsuario.email        
    });
}

// Metodo para resetear el password
const resetearPassword = async (req, res) => {
    // Validar el email
    const { email } = req.body;
    const existeEmail = await Veterinario.findOne({ email });

    if (existeEmail && existeEmail.confirmado) {
        try {
            // Generar un nuevo token       
            existeEmail.token = generarId();

            // Actualizar el usuario
            await existeEmail.save();

            // Enviar el email con instrucciones
            emailRecuperacion({email, nombre:existeEmail.nombre, token: existeEmail.token});

            res.json({ msg: "Hemos enviado las instrucciones a tu email" })
        } catch (error) {
            console.log(error)
        }
    } else {
        const error = new Error("El usuario no existe o no esta confirmado");
        res.status(403).json({ msg: error.message });
    }
}

// Método para comprobar el token
const comprobarToken = async (req, res) => {
    // Obtener el token
    const { token } = req.params;

    // Comprobar que el usuario exista
    const tokenValido = await Veterinario.findOne({ token });

    if (!tokenValido) {
        const error = new Error("Token no Válido, intentalo de nuevo");
        return res.status(403).json({ msg: error.message });
    }else{
        res.json({msg: "Token válido y el usuario existe"});
    }

}

// Guarda el nuevo password
const nuevoPassword = async (req, res) => {
    // Obtener el token
    const { token } = req.params;

    // Comprobar que el token exista
    const existeUsuario = await Veterinario.findOne({ token });

    if (!existeUsuario) {
        const error = new Error("Token no Válido, intentalo de nuevo");
        return res.status(403).json({ msg: error.message });
    }

    // Si el token existe se le da acceso a que cambie la contraseña xd
    // Guardar el password que el usuario manda
    const { password } = req.body;

    try {
        // Quitar el token al objeto, ponerlo en null
        existeUsuario.token = null;

        // Asignar el nuevo password, y en el middleware de mongoose se hashea
        existeUsuario.password = password;

        // Actualizar en la base de datos
        await existeUsuario.save();

        res.json({ msg: "Contraseña actualizada correctamente" });

    } catch (error) {
        console.log(error);
    }


}
// Método para actualizar el perfil
const actualizarPerfil = async (req,res)=>{
    //Obtener el id del usuario
    const {id} = req.params;

    // Obtener la información del usuario 
    const usuario = await Veterinario.findById(id);
        
    if(!usuario){
        res.status(403).json({msg: "No Encontrado"});
    }

    // Verificar si el email ya esta en uso
    const {email} = req.body;
    if(req.body.email !== usuario.email){
        const existeEmail = await Veterinario.findOne({email});
        if(existeEmail){
            const error = new Error("El email ya está en uso");
            return res.status(400).json({msg: error.message});
        }
    }

    if(usuario){
        usuario.nombre = req.body.nombre;
        usuario.email = req.body.email;
        usuario.telefono = req.body.telefono ;
        usuario.web = req.body.web;

        try {
            // Se actualiza en la base de datos
            const usuarioActualizado = await usuario.save();
            res.json(usuarioActualizado);
        } catch (error) {
            console.log(error)
        }
    }
    
}

// Método que permite actualizar el password
const actualizarPassword = async (req,res)=>{
    const {password, password_nuevo} = req.body;
    const {_id} = req.usuario;
        
    // Comprobar si el password del usuario es el mismo
    const usuario = await Veterinario.findById({_id});    
    const validarPassword = await usuario.comprobarPassword(password);
   
    if(!validarPassword){
        res.status(403).json({msg: "El Password Actual No Coincide"});
    }

    // Si todo esta bien se guarda el password nuevo
    usuario.password =  password_nuevo
    // Guardar los cambios en la base de datos
    await usuario.save();
    
    res.json({msg: "Contraseña Actualizada Correctamente"});

}




export {
    registrar,
    perfil,
    confirmar,
    autenticar,
    resetearPassword,
    comprobarToken,
    nuevoPassword,
    actualizarPerfil,
    actualizarPassword
}