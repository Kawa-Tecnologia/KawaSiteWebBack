const express = require("express");
const router = express.Router();
const {
  abandonedRequestsCreateController,
} = require("../controllers/abandoned-requests");
const verifyTokenDev = require("../middlewares/auth_developers");

router.post("/", verifyTokenDev, abandonedRequestsCreateController);

module.exports = router;
