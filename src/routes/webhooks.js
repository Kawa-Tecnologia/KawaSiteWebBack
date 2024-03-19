const express = require("express");
const router = express.Router();
const { webhooksCreateController, webhooksRequestCreateController } = require("../controllers/webhooks");

router.post("/payments", webhooksCreateController );
router.post("/request-devs", webhooksRequestCreateController );

module.exports = router;
