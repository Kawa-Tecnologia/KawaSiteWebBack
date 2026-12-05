const RequestDev = require("../models/requests_devs");
const Users = require("../models/users");
const sendMail = require("./specifics/mail");
const { pointsNecessary } = require("./specifics/pointsNecessary");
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

  const adminEmail =
    process.env.ADMIN_EMAIL || "admin@kawatecnologia.com.br";
  const adminTemplatePath = path.join(
    __dirname,
    "../assets/templates/request-devs-admin.html"
  );
  const escape = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  let adminHtml = fs.readFileSync(adminTemplatePath, "utf8");
  adminHtml = adminHtml
    .replace("{{id}}", escape(id))
    .replace("{{name}}", escape(body.name))
    .replace("{{email}}", escape(body.email))
    .replace("{{phone}}", escape(body.phone))
    .replace("{{type}}", escape(body.type))
    .replace("{{value}}", escape(body.value))
    .replace("{{term}}", escape(body.term))
    .replace("{{local}}", escape(body.local))
    .replace("{{cep}}", escape(body.cep || "-"))
    .replace("{{description}}", escape(body.description).replace(/\n/g, "<br>"));
  await sendMail(
    adminEmail,
    `[Kawa Solutions] Nova solicitação #${id} — ${body.name}`,
    adminHtml,
    [],
    body.email
  );

  await whatsAppService();

  return "ok";
};

const requestDevsUpdateService = async (id, bodyUpdate) => {
  await RequestDev.update(bodyUpdate, {
    where: {
      id: id,
    },
  });
  if (parseInt(bodyUpdate.user_id_requested) > 0) {
    const user = await Users.findOne({
      where: { id: parseInt(bodyUpdate.user_id_requested) },
    });
    const subject = `[Kawa Solutions] Cliente Solicitou seu Serviço ID: ${id}`;
    const filePath = path.join(
      __dirname,
      "../assets/templates/request-devs-user.html"
    );

    let html = fs.readFileSync(filePath, "utf8");
    html = html.replace("{{email}}", process.env.SUPORTE_EMAIL);
    html = html.replace("{{id}}", id);

    await sendMail(user.email, subject, html);
    await whatsAppService();
  }
  return "ok";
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
