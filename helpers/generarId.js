
// Esta función genera un token que se puede utilizar para validar un usuario a la hora de registrarse o resetear el password
const generarId = ()=>{

    const random = Date.now().toString(32) + Math.random().toString(32).substring(2);

    return random;

}


export default generarId;