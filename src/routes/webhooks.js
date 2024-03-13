const express = require("express");
const router = express.Router();
const verifyTokenDev = require("../middlewares/auth_developers");
const { webhooksCreateController } = require("../controllers/webhooks");

router.post("/", verifyTokenDev, webhooksCreateController );

module.exports = router;
