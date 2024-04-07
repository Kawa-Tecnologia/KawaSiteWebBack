const express = require("express");
const router = express.Router();

const verifyTokenDev = require("../middlewares/auth_developers");
const {
  tasksUnattendedServiceController,
  tasksSubscriptionController,
  tasksRespondToTheRequestController,
} = require("../controllers/tasks");
router.post("/subscriptions", verifyTokenDev, tasksSubscriptionController);

router.post(
  "/unattended-service",
  verifyTokenDev,
  tasksUnattendedServiceController
);
router.post(
  "/respond-to-the-request",
  verifyTokenDev,
  tasksRespondToTheRequestController
);

module.exports = router;
