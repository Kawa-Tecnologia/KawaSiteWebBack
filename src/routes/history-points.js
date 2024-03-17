const express = require("express");
const router = express.Router();

const rateLimit = require("express-rate-limit");
const verifyToken = require("../middlewares/auth");
const { historyPointsController } = require("../controllers/history-points");
const limiter = rateLimit({
  windowMs: 30000,
  max: 5,
  message:
    "Muitas tentativas de login a partir deste IP, tente novamente mais tarde.",
  reset: "10 minutes",
});


router.get("/:userId", limiter, verifyToken, historyPointsController);


module.exports = router;
