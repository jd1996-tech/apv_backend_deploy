import express from 'express'; // Para usar esto o el ESM, en el packaje.json es de poner type="module"
import conectarDB from './config/db.js';
import dotenv from "dotenv";
import cors from "cors";
import veterinarioRoutes from './routes/veterinarioRoutes.js';
import pacienteRoutes from "./routes/pacienteRoutes.js";

const app = express();

// Esto se habilita para poder leer los datos de tipo json
app.use(express.json());

// Habilitar las variables de entorno
dotenv.config();


// Conectar a la base de datos
conectarDB();

// Habilitar el cors en ciertos dominios
const dominiosPermitidos = [process.env.FRONT_END_URL];

const corsOptions = {
    origin: function (origin, callback) {
        if (dominiosPermitidos.indexOf(origin) !== -1 || !origin) {
            // El origen del request esta permitido
            callback(null, true);
        } else {
            callback(new Error("No permitido por CORS"));
        }
    }
}

app.use(cors(corsOptions));



const port = process.env.PORT || 3000;

// Rutas

app.use("/api/veterinarios", veterinarioRoutes);

// Routes a los pacientes
app.use("/api/pacientes", pacienteRoutes);

app.listen(port, () => {
    console.log("Servidor funcionando en el puerto", port);
})