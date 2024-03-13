const RequestDev = require("../models/requests_devs");
const Users = require("../models/users");
const sendMail = require("./specifics/mail");
const pointsNecessary = require("./specifics/pointsNecessary");
const whatsAppService = require("./specifics/whatsapp");
const fs = require("fs");
const path = require("path");
const requestDevsIdService = async (id) => {
  return await RequestDev.findOne({
    where: {
      id: id,
    },
  });
};

const requestDevsPerParamsService = async () => {
  return await RequestDev.findAll({
    where: {
      active: true,
      accomplished: false,
    },
  });
};

const requestDevsCreateService = async (body, ip) => {
  const requestBody = {
    title: body.title,
    description: body.description,
    name: body.name,
    email: body.email,
    phone: body.phone,
    ip_adress: ip,
    term: body.term,
    date: null,
    active: true,
    points_required: pointsNecessary(
      body.value,
      body.term,
      body.title,
      body.description,
      body.type,
      body.local
    ),
    accomplished: false,
    value: parseFloat(body.value),
    cep: body.cep,
    type: body.type,
    local: body.local,
    user_id_requested: parseInt(body.user_id_requested),
  };
  const request = await RequestDev.create(requestBody);
  const id = request.id;
  const subject = `[Kawa Solutions] Solicitação de Serviço ID: ${id}`;
  const filePath = path.join(
    __dirname,
    "../assets/templates/request-devs.html"
  );

  let html = fs.readFileSync(filePath, "utf8");
  html = html.replace("{{email}}", process.env.SUPORTE_EMAIL);
  await sendMail(body.email, subject, html);
  await whatsAppService();

  if (parseInt(body.user_id_requested) > 0) {
    const user = await Users.findOne({ where: { id: parseInt(body.user_id_requested) } });
    const subject = `[Kawa Solutions] Cliente Solicitou seu Serviço ID: ${id}`;
    const filePath = path.join(
      __dirname,
      "../assets/templates/request-devs-user.html"
    );

    let html = fs.readFileSync(filePath, "utf8");
    html = html.replace("{{email}}", process.env.SUPORTE_EMAIL);
    html = html.replace("{{id}}", id);

    html = html.replace("{{titulo}}", body.title);

    await sendMail(user.email, subject, html);
    await whatsAppService();
  }

  return "ok";
};

const requestDevsUpdateService = async (id, bodyUpdate) => {
  return await RequestDev.update(bodyUpdate, {
    where: {
      id: id,
    },
  });
};

const requestDevsDeleteService = async (id) => {
  return await RequestDev.update(
    { active: false },
    {
      where: {
        id: id,
      },
    }
  );
};

module.exports = {
  requestDevsIdService,
  requestDevsCreateService,
  requestDevsPerParamsService,
  requestDevsUpdateService,
  requestDevsDeleteService,
};
