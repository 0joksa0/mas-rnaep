import "server-only";
import nodemailer from "nodemailer";

export async function sendActivationEmail(email: string, token: string) {
  const origin = process.env.APP_ORIGIN;
  if (!origin) throw new Error("APP_ORIGIN is missing");
  const link = new URL("/activate", origin);
  link.hash = new URLSearchParams({ token }).toString();
  const smtp = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "127.0.0.1",
    port: Number(process.env.SMTP_PORT ?? 1025),
    secure: false,
    connectionTimeout: 5000,
    socketTimeout: 5000,
  });
  await smtp.sendMail({
    from: "Resolve <no-reply@resolve.example.test>", to: email,
    subject: "Aktiviraj Resolve nalog",
    text: `Ako si upravo kreirao nalog, otvori link i potvrdi aktivaciju u roku od 24 sata. Ako nisi, ignoriši poruku:\n${link.toString()}`,
  });
}
