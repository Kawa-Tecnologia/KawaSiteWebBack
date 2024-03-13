const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 60000, 
    max: 5, // número máximo de tentativas permitidas
    message: 'Muitas tentativas a partir deste IP, tente novamente mais tarde.'
  });
const {
  recommendationsController,
  recommendationsIdController,
  recommendationsCreateController,
  recommendationsUpdateController,
} = require("../controllers/recommendations");
router.get("/", verifyToken, recommendationsController);

router.get("/:email", verifyToken, recommendationsIdController);

router.post("/", limiter, verifyToken, recommendationsCreateController);

router.put("/:id", limiter, verifyToken, recommendationsUpdateController);

module.exports = router;
