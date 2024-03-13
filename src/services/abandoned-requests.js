const abandonedRequest = require("../models/abandoned_requests");
// Rotas para usuários
const abandonedRequestsService = async (email) => {
  return await abandonedRequest.findAll({
    where: {
      user_id: email,
    },
  });
};

const abandonedRequestsIdService = async (id) => {
  return await abandonedRequest.findOne({
    where: {
      id: id,
    },
  });
};

const abandonedRequestsCreateService = async (body) => {
  await abandonedRequest.create({jsonData:body});
  return "ok";
};

const abandonedRequestsUpdateService = async (id, body) => {
  return await abandonedRequest.update(body, {
    where: {
      id: id,
    },
  });
};

const abandonedRequestsDeleteService = async (id) => {
  return await abandonedRequest.update(
    { active: false },
    {
      where: {
        id: id,
      },
    }
  );
};

module.exports = {
  abandonedRequestsService,
  abandonedRequestsIdService,
  abandonedRequestsCreateService,
  abandonedRequestsUpdateService,
  abandonedRequestsDeleteService
};
