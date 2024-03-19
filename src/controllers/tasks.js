
const createLogs = require("../services/specifics/createLogs");
const unattendedService = require("../tasks/unattendedService");
const tasksSubscriptionController = async (req, res) => {

};

const tasksUnattendedServiceController = async (req, res) => {
  try {
    const services = await unattendedService();
    res.status(200).json({ message: "Tasks realizada", services });
  } catch (error) {
    await createLogs("tasksUnattendedServiceController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  tasksSubscriptionController,
  tasksUnattendedServiceController,
};
