const express = require("express");
const router = express.Router();

const {
  requestDevsIdController,
  requestDevsPerParamsController,
  requestDevsCreateController,
  requestDevsUpdateController,
  requestDevsDeleteController,
} = require("../controllers/request-devs");
const verifyTokenDev = require("../middlewares/auth_developers");
const verifyToken = require("../middlewares/auth");

router.get("/:id", verifyTokenDev, requestDevsIdController);
router.get("/", verifyToken, requestDevsPerParamsController);
router.post("/", verifyTokenDev, requestDevsCreateController);

router.put("/:id", verifyTokenDev, requestDevsUpdateController);

router.delete("/:id", verifyTokenDev, requestDevsDeleteController);

module.exports = router;
