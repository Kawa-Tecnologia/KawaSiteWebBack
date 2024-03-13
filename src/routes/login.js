const express = require("express");
const LoginController = require("../controllers/login");
const router = express.Router();
const rateLimit = require("express-rate-limit");
const checkAndBlockUser = require("../middlewares/verify_blocked");
const limiter = rateLimit({
  windowMs: 60000,
  max: 3,
  message:
    "Muitas tentativas de login a partir deste IP, tente novamente mais tarde.",
  reset: "10 minutes",
});

router.post("/", checkAndBlockUser, limiter, LoginController);

module.exports = router;
