const express = require("express");
const router = express.Router();

const rateLimit = require("express-rate-limit");
const verifyTokenDev = require("../middlewares/auth_developers");
const { professionalSearchController } = require("../controllers/professional");
const limiter = rateLimit({
  windowMs: 30000,
  max: 5,
  message:
    "Muitas tentativas de login a partir deste IP, tente novamente mais tarde.",
  reset: "10 minutes",
});


router.post("/search", limiter, verifyTokenDev, professionalSearchController);


module.exports = router;
