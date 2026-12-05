const fs = require("fs");
const path = require("path");
const { waitUntil } = require("@vercel/functions");
const RequestDev = require("../models/requests_devs");
const Users = require("../models/users");
const sendMail = require("./specifics/mail");
const { pointsNecessary } = require("./specifics/pointsNecessary");

const templatesDir = path.join(__dirname, "../assets/templates");
const customerTemplate = fs.readFileSync(
  path.join(templatesDir, "request-devs.html"),
  "utf8"
);
const adminTemplate = fs.readFileSync(
  path.join(templatesDir, "request-devs-admin.html"),
  "utf8"
);
const userRequestedTemplate = fs.readFileSync(
  path.join(templatesDir, "request-devs-user.html"),
  "utf8"
);

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function fill(template, vars) {
  return Object.entries(vars).reduce(
    (html, [key, value]) => html.replaceAll(`{{${key}}}`, value),
    template
  );
}

function runInBackground(promise) {
  const task = promise.catch((error) =>
    console.error("Falha ao notificar solicitação:", error)
  );
  if (process.env.VERCEL) {
    waitUntil(task);
  }
}

async function notifyNewRequest(body, id) {
  const subject = `[Kawa Solutions] Solicitação de Serviço ID: ${id}`;
  const customerHtml = fill(customerTemplate, {
    email: process.env.SUPORTE_EMAIL,
  });
  const adminHtml = fill(adminTemplate, {
    id: escapeHtml(id),
    name: escapeHtml(body.name),
    email: escapeHtml(body.email),
    phone: escapeHtml(body.phone),
    type: escapeHtml(body.type),
    value: escapeHtml(body.value),
    term: escapeHtml(body.term),
    local: escapeHtml(body.local),
    cep: escapeHtml(body.cep || "-"),
    description: escapeHtml(body.description).replace(/\n/g, "<br>"),
  });
  const adminEmail =
    process.env.ADMIN_EMAIL || "admin@kawatecnologia.com.br";

  await Promise.all([
    sendMail(body.email, subject, customerHtml),
    sendMail(
      adminEmail,
      `[Kawa Solutions] Nova solicitação #${id} — ${body.name}`,
      adminHtml,
      [],
      body.email
    ),
  ]);
}

const requestDevsIdService = async (id) => {
  return RequestDev.findOne({ where: { id } });
};

const requestDevsPerParamsService = async () => {
  return RequestDev.findAll({
    where: { active: true, accomplished: false },
  });
};

const requestDevsCreateService = async (body, ip) => {
  const request = await RequestDev.create({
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
  });

  runInBackground(notifyNewRequest(body, request.id));
  return request.id;
};

const requestDevsUpdateService = async (id, bodyUpdate) => {
  await RequestDev.update(bodyUpdate, { where: { id } });
  if (parseInt(bodyUpdate.user_id_requested) > 0) {
    const user = await Users.findOne({
      where: { id: parseInt(bodyUpdate.user_id_requested) },
    });
    const html = fill(userRequestedTemplate, {
      email: process.env.SUPORTE_EMAIL,
      id,
    });
    runInBackground(
      sendMail(
        user.email,
        `[Kawa Solutions] Cliente Solicitou seu Serviço ID: ${id}`,
        html
      )
    );
  }
  return "ok";
};

const requestDevsDeleteService = async (id) => {
  return RequestDev.update({ active: false }, { where: { id } });
};

module.exports = {
  requestDevsIdService,
  requestDevsCreateService,
  requestDevsPerParamsService,
  requestDevsUpdateService,
  requestDevsDeleteService,
};
