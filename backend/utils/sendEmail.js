import nodeMailer from "nodemailer";

export const sendEmail = async (options) => {
  const transporter = nodeMailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_MAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  try {
    await transporter.verify();
    console.log("✅ SMTP Connected Successfully");
  } catch (err) {
    console.error("❌ SMTP Verify Error:", err);
    throw err;
  }

  const mailOptions = {
    from: process.env.SMTP_MAIL,
    to: options.email,
    subject: options.subject,
    text: `${options.message}

Email of User: ${options.userEmail}`,
  };

  const info = await transporter.sendMail(mailOptions);
  console.log("✅ Email Sent:", info.response);
};