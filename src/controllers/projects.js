const {
  projectsService,
  projectsActiveService,
  projectsIdService,
  projectsCreateService,
  projectsUpdateService,
} = require("../services/projects");
const createLogs = require("../services/specifics/createLogs");
const projectsController = async (req, res) => {
  try {
    if (!req.params?.user) {
      res.status(400).json({ message: "User não encontrado" });
    }
    const { user } = req.params;
    const projects = await projectsService(user);
    res.status(200).json({
      message: "Projetos encontrados",
      projects: projects,
    });
  } catch (error) {
    await createLogs("projectsController", error);

    res.status(400).json({ message: error.message });
  }
};

const projectsActiveController = async (req, res) => {
  try {
    const projects = await projectsActiveService();
    res.status(200).json({
      message: "Projetos Ativos encontrados",
      projects: projects,
    });
  } catch (error) {
    await createLogs("projectsActiveController", error);

    res.status(400).json({ message: error.message });
  }
};

const projectsIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const project = await projectsIdService(id);
    res.status(200).json({
      message: "Projeto encontrado",
      projects: project,
    });
  } catch (error) {
    await createLogs("projectsIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const projectsCreateController = async (req, res) => {
  try {
    const body = req.body;
    await projectsCreateService(body);
    res.status(201).json({
      message: "Projeto criado com sucesso",
    });
  } catch (error) {
    await createLogs("projectsCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const projectsUpdateController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const body = req.body;
    await projectsUpdateService(id, body);
    res.status(200).json({
      message: "Projeto atualizado com sucesso",
    });
  } catch (error) {
    await createLogs("projectsUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  projectsController,
  projectsActiveController,
  projectsCreateController,
  projectsIdController,
  projectsUpdateController,
};
