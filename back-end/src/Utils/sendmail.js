import nodemailer from "nodemailer";

export const sendMail = async (to, subject, text) => {
  console.log("MAIL USER:", process.env.MAILTRAP_SMTP_USER); //debug
  console.log("MAIL PASS:", process.env.MAILTRAP_SMTP_PASS); // debug

  const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: '"Note App" <no-reply@noteapp.com>',
    to,
    subject,
    text,
  });
};
