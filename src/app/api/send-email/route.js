import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = parseInt(process.env.SMTP_PORT || "587", 10);
const SMTP_SECURE = process.env.SMTP_SECURE === "true";
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const EMAIL_TO = process.env.EMAIL_TO || "gyanjourneywithus@gmail.com";
const EMAIL_FROM = process.env.EMAIL_FROM || SMTP_USER;

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_SECURE,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

function missingConfig() {
  return !SMTP_HOST || !SMTP_USER || !SMTP_PASS || !EMAIL_TO;
}

export async function POST(request) {
  if (missingConfig()) {
    return NextResponse.json(
      { error: "SMTP configuration is missing. Set SMTP_HOST, SMTP_USER, SMTP_PASS, and EMAIL_TO." },
      { status: 500 }
    );
  }

  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  const mailOptions = {
    from: EMAIL_FROM,
    to: EMAIL_TO,
    replyTo: email,
    subject: `Contact form message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p>${message}</p>`,
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true, message: "Email sent." });
  } catch (error) {
    return NextResponse.json(
      { error: error?.message || "Failed to send email." },
      { status: 500 }
    );
  }
}
