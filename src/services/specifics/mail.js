const nodemailer = require("nodemailer");

const sendMail = async (destinatario, assunto, corpoHTML, attachments, replyTo) => {
  const mailOptions = {
    from: `Kawa Tecnologia<${process.env.USER_EMAIL}>`,
    to: destinatario,
    subject: assunto,
    html: corpoHTML,
    bcc: [],
    replyTo: replyTo || process.env.USER_EMAIL,
    attachments: attachments ? attachments : [],
  };
  const transporter = nodemailer.createTransport({
    service: "gmail",
    port: 587,
    secure: false,
    auth: {
      user: process.env.USER_EMAIL,
      pass: process.env.TOKEN_EMAIL,
    },
  });
  return await transporter.sendMail(mailOptions);
};

module.exports = sendMail;
