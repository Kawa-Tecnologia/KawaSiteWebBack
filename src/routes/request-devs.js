const express = require("express");
const router = express.Router();
const {
  requestDevsCreateController,
  requestDevsUpdateController,
} = require("../controllers/request-devs");
const verifyTokenDev = require("../middlewares/auth_developers");

router.post("/", verifyTokenDev, requestDevsCreateController);
router.put("/:id", verifyTokenDev, requestDevsUpdateController);

module.exports = router;
