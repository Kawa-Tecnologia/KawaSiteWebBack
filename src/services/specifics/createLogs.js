const Logs = require("../../models/logs");

const createLogs = async (functionMethod, error)=>{
    await Logs.create({
        type: "ERROR",
        function: functionMethod,
        jsonData: {
          message: error.message || error.stack,
          error: JSON.stringify(error),
        },
      });
}

module.exports = createLogs