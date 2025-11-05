import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();

async function main() {
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: process.env.MAIL_SECURE === "true",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: '"Nodemailer" <joaoleandrotestes@gmail.com>',
      to: "joao <joaoleandro103@gmail.com>",
      subject: "Enviando e-mail com Node.js",
      html: "<h1>Recover Password</h1><a href='www.joaoleandro.site'>joaoleandrosite</a>",
    });

    console.log("✅ E-mail enviado:", info.messageId);
  } catch (error) {
    console.error("❌ Erro ao enviar e-mail:", error);
  }
}

main();

app.listen(3333, () => console.log("🚀 Server is running"));
