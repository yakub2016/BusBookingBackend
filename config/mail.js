const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async (to, subject, html) => {
  transporter.sendMail(
    {
      from: '"Welcome Mail 👻"<yakub@spackdigi.com>',
      to,
      subject,
      html,
    },
    (error, info) => {
      if (error) {
        return console.log("Mail sending error: ", error);
      }
      console.log("Email sent successfully: ", info?.response);
    },
  );
};

module.exports = sendEmail;
