const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
  windowMs: 30000,
  max: 3,
  message: "Muitas tentativas a partir deste IP, tente novamente mais tarde.",
});
const verifyTokenDev = require("../middlewares/auth_developers");
const { buyController, buySubController } = require("../controllers/buy");

router.post("/", limiter, verifyToken, buyController);
router.post("/subscription", limiter, verifyTokenDev, buySubController);

module.exports = router;
