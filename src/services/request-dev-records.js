const RequestDev = require("../models/requests_devs");
const RequestDevRecords = require("../models/requests_devs_records");
const Users = require("../models/users");
const sendMail = require("../services/specifics/mail");
const path = require("path");
const fs = require("fs");
const Points = require("../models/points");
const sequelize = require("../databases/postgres");
const { User } = require("mercadopago");
const requestDevsRecordsIdService = async (id) => {
  return await RequestDevRecords.findOne({
    where: {
      id: id,
    },
  });
};

const requestDevsRecordsPerParamsService = async (query) => {
  query.receive_user_id = parseInt(query.receive_user_id);
  return await RequestDevRecords.findAll({
    where: query,
  });
};

const requestDevsRecordsCreateService = async (body) => {
  const user = await Users.findOne({
    where: {
      id: body.receive_user_id,
    },
  });

  if (user.points >= body.points_required) {
    const receiptBody = {
      request_dev_id: body.request_dev_id,
      receive_user_id: body.receive_user_id,
      accomplished: false,
      date: null,
      active: true,
      avaliation: 0,
      request_comment: "",
      status: body.status,
    };
    const requestRecord = await RequestDevRecords.create(receiptBody);

    await Users.update(
      { points: sequelize.literal(`points - ${body.points_required}`) },
      {
        where: {
          id: body.receive_user_id,
        },
      }
    );

    await Points.create({
      user_id: body.receive_user_id,
      points_acquired: body.points_required,
      amount_paid: body.points_required / 100,
      status: "APPROVED",
      type: "DEBIT",
      process_id: requestRecord.id,
    });
  } else {
    throw new Error("Pontos insuficientes");
  }
  return "ok";
};

const requestDevsRecordsUpdateService = async (id, bodyUpdate) => {
  const idInteger = parseInt(id);
  await RequestDevRecords.update(bodyUpdate, {
    where: {
      id: idInteger,
    },
    validate: true,
  });

  const requestDevRecords = await RequestDevRecords.findOne({
    where: {
      id: idInteger,
    },
    include: [
      {
        model: RequestDev,
        required: true,
      },
    ],
  });

  if (bodyUpdate.accomplished) {
    await RequestDev.update(
      {
        accomplished: true,
      },
      {
        where:{
          id: requestDevRecords.request_dev_id,
        }
      }
    );
  }
  const user = await Users.findOne({
    where: {
      id: requestDevRecords.receive_user_id,
    },
  });
  if (requestDevRecords.status === "PAID") {
    const subject = `[Kawa Solutions] Realização de Serviço Solicitado ID: ${id}`;
    const filePath = path.join(
      __dirname,
      "../assets/templates/accomplished-service.html"
    );

    let html = fs.readFileSync(filePath, "utf8");
    const userName = user.fullname;
    html = html.replace("{{userName}}", userName);
    html = html.replace("{{name}}", requestDevRecords.RequestDev.name);
    html = html.replace("{{email}}", requestDevRecords.RequestDev.email);
    html = html.replace("{{userName1}}", userName);
    html = html.replace("{{serviceId}}", requestDevRecords.RequestDev.id);
    html = html.replace("{{URL_FRONT}}", process.env.URL_FRONT);

    await sendMail("rohsk10@gmail.com", subject, html);
  }
  return "ok";
};

const requestDevsRecordsDeleteService = async (id) => {
  return await RequestDevRecords.update(
    { active: false },
    {
      where: {
        id: id,
      },
    }
  );
};

module.exports = {
  requestDevsRecordsIdService,
  requestDevsRecordsCreateService,
  requestDevsRecordsPerParamsService,
  requestDevsRecordsUpdateService,
  requestDevsRecordsDeleteService,
};
