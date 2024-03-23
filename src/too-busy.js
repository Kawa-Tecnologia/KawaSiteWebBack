const tooBusy = require("toobusy-js");

const tooBusyCheck = async (req, res, next) => {
  if (tooBusy()) {
    res.status(503).send("Server too busy");
  }
  next();
};

module.exports = tooBusyCheck;
