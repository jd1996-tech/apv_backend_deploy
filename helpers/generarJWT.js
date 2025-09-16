import jwt from "jsonwebtoken";

// Función que sirve para generar un JSON WebToken con el id del usuario
const generarJWT = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" })
}


export default generarJWT;