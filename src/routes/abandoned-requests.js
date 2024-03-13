const express = require("express");
const router = express.Router();
const {
  abandonedRequestsIdController,
  abandonedRequestsPerEmailController,
  abandonedRequestsCreateController,
  abandonedRequestsUpdateController,
  abandonedRequestsDeleteController,
} = require("../controllers/abandoned-requests");
const verifyTokenDev = require("../middlewares/auth_developers");

router.get("/", verifyTokenDev, abandonedRequestsPerEmailController);

router.get("/:id", verifyTokenDev, abandonedRequestsIdController);

router.post("/", verifyTokenDev, abandonedRequestsCreateController);

router.put("/:id",  verifyTokenDev, abandonedRequestsUpdateController);
router.put("/",  verifyTokenDev, abandonedRequestsUpdateController);

router.delete("/:id", verifyTokenDev, abandonedRequestsDeleteController);

module.exports = router;
