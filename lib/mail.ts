import nodemailer from 'nodemailer';

const globalForTransporter = globalThis as unknown as {
  transporter: nodemailer.Transporter | undefined
}

const getTransporter = () => {
  if (!globalForTransporter.transporter) {
    globalForTransporter.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return globalForTransporter.transporter!;
}

export async function sendMail({ to, subject, html }: { to: string; subject: string; html: string }) {
  const transporter = getTransporter();
  return transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject,
    html,
  });
}
