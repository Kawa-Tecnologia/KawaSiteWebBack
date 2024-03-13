const Tickets = require("../models/tickets");
const { receiptCreateService } = require("./receipts");
const ticketsService = async (userId) => {
  return await Tickets.findAll({
    where: {
      user_id: userId,
    },
  });
};

const ticketsIdService = async (id) => {
  return await Tickets.findOne({
    where: {
      id: id,
    },
  });
};

const ticketsCreateService = async (body) => {
  await Tickets.create(body);

  await receiptCreateService(req, res);
  return "ok";
};

const ticketsUpdateService = async (id, body) => {
  return await Tickets.update(body, {
    where: {
      id: id,
    },
  });
};

module.exports = {
  ticketsService,
  ticketsIdService,
  ticketsCreateService,
  ticketsUpdateService,
};
