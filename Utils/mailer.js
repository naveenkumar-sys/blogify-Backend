import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.PASS_EMAIL,
    pass: process.env.PASS_KEY,
  },
  tls: {
    rejectUnauthorized: false, 
  },
});

const sendMail = async (to, subject, text) => {
  const mailOptions = {
    from: process.env.PASS_EMAIL,
    to: to, // ✅ now defined
    subject,
    text,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error.message);
    throw error;
  }
};

export default sendMail;
