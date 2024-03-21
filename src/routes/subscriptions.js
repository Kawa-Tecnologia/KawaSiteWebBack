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
  subscriptionsController,
  subscriptionsIdController,
  subscriptionsCreateController,
  subscriptionsUpdateController,
} = require("../controllers/subscriptions");
router.get("/:user_id", verifyToken, subscriptionsController);

router.get("/:id", verifyToken, subscriptionsIdController);

router.post("/", limiter, verifyToken, subscriptionsCreateController);

router.put("/:id", limiter, verifyToken, subscriptionsUpdateController);

module.exports = router;
