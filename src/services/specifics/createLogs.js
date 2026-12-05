const Logs = require("../../models/logs");

const createLogs = async (functionMethod, error) => {
  try {
    await Logs.create({
      type: "ERROR",
      function: functionMethod,
      jsonData: {
        message: error.message || error.stack,
        error: JSON.stringify(error),
      },
    });
  } catch (logError) {
    console.error("Falha ao gravar log no banco:", logError.message);
    console.error("Erro original:", error);
  }
};

module.exports = createLogs;