import mongoose from "mongoose";
import bcrypt from "bcrypt";
import generarId from "../helpers/generarId.js";

const veterinarioSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    telefono: {
        type: String,
        default: null,
        trim: true
    },
    web: {
        type: String,
        default: null
    },
    token: {
        type: String,
        default: generarId
    },
    confirmado: {
        type: Boolean,
        default: false
    }
})

// Antes de guardar en la base de datos se genera un salt y se hashea el password, es un middleware, el hook se llama pre
veterinarioSchema.pre("save", async function(next){
    // Si el password ya esta hasheado no se vuelve a hashear, si la contraseña no fue modificada se salta al siguiente paso
    if(!this.isModified("password")){
        next();
    }

    // Se genera la salt
    const salt = await bcrypt.genSalt(10);

    //Hashea el password antes de guardarlo
    this.password = await bcrypt.hash(this.password, salt);   
    
});

// Metodo que comprueba si el password del usuario esta correcto cuando se loguea

veterinarioSchema.methods.comprobarPassword = async function(passwordFormulario){
    return await bcrypt.compare(passwordFormulario, this.password);
}

// Registrarlo en mongoose

const Veterinario = mongoose.model("Veterinario", veterinarioSchema);

export default Veterinario;