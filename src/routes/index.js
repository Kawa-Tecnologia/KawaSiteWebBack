const express = require("express");
const router = express.Router();

const userRoutes = require("./users");
const reviewRoutes = require("./reviews");
const requestDevsRoutes = require("./request-devs");
const abandonedRequestsRoutes = require("./abandoned-requests");
const webhooksRoutes = require("./webhooks");

router.use("/user", userRoutes);
router.use("/reviews", reviewRoutes);
router.use("/request-devs", requestDevsRoutes);
router.use("/abandoned-requests", abandonedRequestsRoutes);
router.use("/webhooks", webhooksRoutes);

module.exports = router;
