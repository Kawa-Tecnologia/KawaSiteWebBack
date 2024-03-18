const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const {
  trainingDevController,
  trainingDevCreateController,
  trainingDevDeleteController,
} = require("../controllers/training-dev");

router.get("/", verifyToken, trainingDevController);
router.post("/", verifyToken, trainingDevCreateController);
router.put("/:id", verifyToken, trainingDevDeleteController);
module.exports = router;
