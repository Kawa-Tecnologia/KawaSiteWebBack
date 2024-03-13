const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const verifyTokenDev = require("../middlewares/auth_developers");

const {
  reviewController,
  reviewIdController,
  reviewCreateController,
  reviewUpdateController,
} = require("../controllers/reviews");
router.get("/", verifyToken, reviewController);

router.get("/:id", verifyToken, reviewIdController);

router.post("/", verifyTokenDev, reviewCreateController);

router.put("/:id", verifyToken, reviewUpdateController);

module.exports = router;
