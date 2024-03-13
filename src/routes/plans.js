const express = require("express");
const router = express.Router();

const verifyTokenDev = require("../middlewares/auth_developers");
const { plansIdController, plansController } = require("../controllers/plans");
router.get("/:id", verifyTokenDev, plansIdController);
router.get("/", verifyTokenDev, plansController);

module.exports = router;
