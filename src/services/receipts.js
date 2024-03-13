const Receipt = require("../models/receipts");
const { Op } = require("sequelize");
const sendMail = require("./specifics/mail");
const convertToCSV = require("./specifics/exportData");
const fs = require("fs");
const { v4: uuidv4 } = require('uuid');

const path = require("path");
const receiptIdService = async (id) => {
  return await Receipt.findOne({
    where: {
      id: id,
    },
  });
};

const buildWhereClause = (params) => {
  const whereClause = {};
  for (const key in params) {
    if (params[key].includes(",")) {
      const listaNumeros = params[key].split(",").map(Number);
      whereClause[key] = { [Op.in]: listaNumeros };
    } else {
      whereClause[key] = params[key];
    }
  }
  return whereClause;
};

const receiptsPerParamsService = async (query) => {
  const whereClause = buildWhereClause(query);
  return await Receipt.findAll({
    where: whereClause,
  });
};

const receiptsForExcelService = async (
  receive_user_id,
  userEmail,
  userName
) => {
  const receipts = await Receipt.findAll({
    where: {
      receive_user_id: parseInt(receive_user_id),
    },
    raw: true,
  });

  const dataCSV = convertToCSV(receipts);

  const subject = "[Kawa Devs] Recebimentos exportados para o excel";
  const filePath = path.join(
    __dirname,
    "../assets/templates/export-receipts.html"
  );
  let html = fs.readFileSync(filePath, "utf8");

  html = html.replace("{{userName}}", userName);
  html = html.replace("{{email}}", userEmail);
  const attachments = [
    {
      filename: `data_${uuidv4()}.csv`,
      content: dataCSV
    }
  ]
  await sendMail(userEmail, subject, html, attachments);
};

const receiptCreateService = async (body) => {
  const { user_id, points, project_id } = body;
  const receiptBody = {
    status: "CREATED",
    user_id: user_id,
    project_id: project_id,
    amount: 0,
    date_receive: new Date(),
    date_pay: null,
    points: points,
    rate: 0,
  };
  await Receipt.create(receiptBody);
  return "ok";
};

const receiptUpdateService = async (id, bodyUpdate) => {
  return await Receipt.update(bodyUpdate, {
    where: {
      id: id,
    },
  });
};

const receiptUpdateForReceiveService = async (id, body) => {
  const bodyUpdate = {
    date_pay: new Date(),
    status: body.status,
    user_id: 1000, //usuario da plataforma
  };
  return await Receipt.update(bodyUpdate, {
    where: {
      receive_user_id: parseInt(id),
      status: "PAID",
    },
  });
};

const receiptDeleteService = async (id) => {
  return await Receipt.update(
    { status: "CANCELLED" },
    {
      where: {
        id: id,
      },
    }
  );
};

module.exports = {
  receiptIdService,
  receiptCreateService,
  receiptsPerParamsService,
  receiptUpdateService,
  receiptUpdateForReceiveService,
  receiptDeleteService,
  receiptsForExcelService,
};
