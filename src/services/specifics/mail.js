const nodemailer = require("nodemailer");

let transporter;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      port: 587,
      secure: false,
      auth: {
        user: process.env.USER_EMAIL,
        pass: process.env.TOKEN_EMAIL,
      },
    });
  }
  return transporter;
}

const sendMail = async (
  destinatario,
  assunto,
  corpoHTML,
  attachments,
  replyTo
) => {
  return getTransporter().sendMail({
    from: `Kawa Tecnologia<${process.env.USER_EMAIL}>`,
    to: destinatario,
    subject: assunto,
    html: corpoHTML,
    bcc: [],
    replyTo: replyTo || process.env.USER_EMAIL,
    attachments: attachments ? attachments : [],
  });
};

module.exports = sendMail;
