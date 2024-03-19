const express = require("express");
const router = express.Router();

const verifyTokenDev = require("../middlewares/auth_developers");
const { tasksUnattendedServiceController, tasksSubscriptionController } = require("../controllers/tasks");
router.post("/subscriptions", verifyTokenDev, tasksSubscriptionController);

router.post("/unattended-service", verifyTokenDev, tasksUnattendedServiceController);

module.exports = router;
