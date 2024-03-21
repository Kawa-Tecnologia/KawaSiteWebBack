const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 60000, 
    max: 3, // número máximo de tentativas permitidas
    message: 'Muitas tentativas a partir deste IP, tente novamente mais tarde.'
  });
const {
  paymentsController,
  paymentsIdController,
  paymentsCreateController,
  paymentsUpdateController,
} = require("../controllers/payments");
router.get("/:user_id", verifyToken, paymentsController);

router.get("/:id", verifyToken, paymentsIdController);

router.post("/", limiter, verifyToken, paymentsCreateController);

router.put("/:id", limiter, verifyToken, paymentsUpdateController);

module.exports = router;
