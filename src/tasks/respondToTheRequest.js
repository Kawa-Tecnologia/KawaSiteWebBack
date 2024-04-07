const RequestDev = require("../models/requests_devs");
const Users = require("../models/users");
const Handlebars = require("handlebars");

const { Op } = require("sequelize");
const sendMail = require("../services/specifics/mail");
const path = require("path");
const fs = require("fs");
const respondToTheRequest = async () => {
  const today = new Date();
  const limitDate = new Date(today);

  limitDate.setDate(today.getDate() - 7);
  const requestDevs = await RequestDev.findAll({
    where: {
      active: true,
      accomplished: false,
      created_at: {
        [Op.lte]: limitDate,
      },
    },
    limit: 8,
    raw: true,
  });
  requestDevs.forEach((request) => {
    switch (request.type) {
      case "training":
        request.type = "treinamento";
        break;
      case "implementation":
        request.type = "implementação";
        break;
      case "course":
        request.type = "curso";
        break;
      case "technical_support":
        request.type = "suporte técnico";
        break;
      case "operational_support":
        request.type = "suporte operacional";
        break;
      case "maintenance":
        request.type = "manutenção";
        break;
      case "other":
        request.type = "outro";
        break;
      default:
        break;
    }
  });
  const users = await Users.findAll({
    where: {
      active: true,
      plan_id: {
        [Op.in]: [5, 6, 7, 8],
      },
    },
  });

  const templatePath = path.join(
    __dirname,
    "../assets/templates/request-pending.hbs"
  );
  const templateSource = fs.readFileSync(templatePath, "utf8");

  const template = Handlebars.compile(templateSource);
  for (const user of users) {
    const subject = `[Kawa Devs] Solicitações Pendentes`;
    const URL_FRONT = process.env.URL_FRONT;

    const html = template({ requestDevs, URL_FRONT });

    await sendMail(user.email, subject, html);
  }
};

module.exports = respondToTheRequest;
