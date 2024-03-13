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
  ordersController,
  ordersIdController,
  ordersCreateController,
  ordersUpdateController,
} = require("../controllers/orders");
router.get("/", verifyToken, ordersController);

router.get("/:id", verifyToken, ordersIdController);

router.post("/", limiter, verifyToken, ordersCreateController);

router.put("/:id", limiter, verifyToken, ordersUpdateController);

module.exports = router;
