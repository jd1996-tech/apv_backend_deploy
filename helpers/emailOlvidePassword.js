import nodemailer from "nodemailer";

const emailRecuperacion = async (datos) => {
    // Credenciales para usar el email, se usó mailtrap
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    // Enviar el email
    const { nombre, email, token } = datos;

    const info = await transporter.sendMail({
        from: "APV - Administrador de Pacientes de Veterinaria",
        to: email,
        subject: "Recupera tu password en APV",
        text: "Recupera tu password en APV",
        html: `<p>Hola ${nombre}, reestablece tu password en APV.</p>
                <p>Para recuperar tu passsword, solo debes hacer click en el siguiente enlace:
                <a href="${process.env.FRONT_END_URL}/reestablecer/${token}">Reestablecer Password</a></p>
                 <p> Si tu no solicitaste este cambio, puedes ignorar este mensaje</p>
            `
    });

    console.log("Mensaje enviado: %s", info.messageId);



}

export default emailRecuperacion;