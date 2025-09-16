import jwt from "jsonwebtoken";
import Veterinario from "../models/Veterinario.js";


const verificarAutenticacion = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            // Token que se obtiene cuando se autentica el usuario
            token = req.headers.authorization.split(" ")[1];

            //  Verifica la validez del token usando la clave secreta
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Busca al usuario en la BD por el id guardado en el token
            // El .select("-password -token -confirmado") excluye esos campos sensibles
            req.usuario = await Veterinario.findById(decoded.id).select("-password -token -confirmado");

            // Si todo sale bien, pasa a la siguiente función/ruta
            return next();

        } catch (error) {
            // Si jwt.verify falla, el token es inválido o expiró
            const e = new Error("Token no válido");
            return res.status(403).json({ msg: e.message });
        }
    }


    // Si no se encontró ningún token en el header
    if (!token) {
        const error = new Error("Token no Válido o Inexistente");
        res.status(403).json({ msg: error.message });
    }
}

export default verificarAutenticacion;