const express = require("express");
const router = express.Router();
const { reviewCreateController } = require("../controllers/reviews");
const verifyTokenDev = require("../middlewares/auth_developers");

router.post("/", verifyTokenDev, reviewCreateController);

module.exports = router;
