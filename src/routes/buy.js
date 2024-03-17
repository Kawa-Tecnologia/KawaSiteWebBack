const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
  windowMs: 30000,
  max: 3, 
  message: "Muitas tentativas a partir deste IP, tente novamente mais tarde.",
});
const buyController  = require("../controllers/buy");
router.post("/", limiter, verifyToken, buyController);

module.exports = router;
