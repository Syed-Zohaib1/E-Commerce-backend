import nodemailer from "nodemailer";

export const SendMail = async (data) => {
  const { email, subject, message } = data;
  try {
    // Configure your SMTP email transport
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE === "true" || true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"Contact Form" <${process.env.MAIL_FROM}>`,
      to: process.env.MAIL_TO, // Where you want to receive messages
      replyTo: email, // User's email — so you can reply directly
      subject: subject,
      text: `From: ${email}\n\n${message}`,
      html: `<p><strong>From:</strong> ${email}</p>
             <p><strong>Message:</strong></p>
             <p>${message.replace(/\n/g, "<br>")}</p>`,
    });

    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Email sending error:", error);
    return { success: false, error: error.message || error.toString() };
  }
};
