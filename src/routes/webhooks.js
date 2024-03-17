const express = require("express");
const router = express.Router();
const { webhooksCreateController } = require("../controllers/webhooks");

router.post("/", webhooksCreateController );

module.exports = router;
