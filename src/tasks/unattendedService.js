const RequestDev = require("../models/requests_devs");
const { Op } = require("sequelize");
const sendMail = require("../services/specifics/mail");
const path = require("path");
const fs = require("fs");
const unattendedService = async () => {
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
  });

  for (const request of requestDevs) {
    const subject = `[Kawa Solutions] Solicitação ID:${request.id}`;
    const filePath = path.join(
      __dirname,
      "../assets/templates/request-requested.html"
    );
    let html = fs.readFileSync(filePath, "utf8");

    html = html.replace("{{email}}", process.env.PLATFORM_EMAIL);
    html = html.replace("{{id}}", request.id);
    html = html.replace("{{name}}", request.name);
    html = html.replace(
      "{{URL_SEARCH_DEV}}",
      `${process.env.URL_FRONT}/request-dev?id=${request.id}`
    );

    await sendMail("rohsk10@gmail.com", subject, html);
  }
};

module.exports = unattendedService;
