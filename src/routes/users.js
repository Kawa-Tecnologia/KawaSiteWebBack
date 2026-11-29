const express = require("express");
const router = express.Router();
const { usersController } = require("../controllers/user");
const verifyTokenDev = require("../middlewares/auth_developers");

router.get("/", verifyTokenDev, usersController);

module.exports = router;
