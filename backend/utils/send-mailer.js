import nodemailer from "nodemailer";

export const sendmail = async (to, subject, text) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.MAILTRAP_SMIP_HOST,
      port: process.env.MAILTRAP_SMIP_PORT,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.MAILTRAP_SMIP_USER,
        pass: process.env.MAILTRAP_SMIP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: '"Inngest TMS',
      to: to,
      subject: subject,
      text: text, // plain‑text body
    });

    console.log("Message sent:", info.messageId);
    return info;
  } catch (error) {
    console.log("Invalid Email Id ", error);
    throw error;
  }
};
