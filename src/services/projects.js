const Project = require("../models/projects");
const { Op } = require("sequelize");
const projectsService = async (user) => {
  return await Project.findAll({
    where: {
      user_id: user,
    },
  });
};

const projectsActiveService = async () => {
  return await Project.findAll({
    where: {
      active: true,
      date: {
        [Op.lt]: new Date(),
      },
    },
  });
};

const projectsIdService = async (id) => {
  return await Project.findOne({
    where: {
      id: id,
    },
  });
};

const projectsCreateService = async (body) => {
  await Project.create(body);
  return "ok";
};

const projectsUpdateService = async (id, body) => {
  return await Project.update(body, {
    where: {
      id: id,
    },
  });
};

module.exports = {
  projectsService,
  projectsActiveService,
  projectsCreateService,
  projectsIdService,
  projectsUpdateService,
};
