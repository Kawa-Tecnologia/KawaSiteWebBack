const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth");
const {
  requestDevsRecordsIdController,
  requestDevsRecordsPerParamsController,
  requestDevsRecordsCreateController,
  requestDevsRecordsUpdateController,
  requestDevsRecordsDeleteController,
} = require("../controllers/request-devs-records");

router.get("/:id", verifyToken, requestDevsRecordsIdController);
router.get("/", verifyToken, requestDevsRecordsPerParamsController);
router.post("/", verifyToken, requestDevsRecordsCreateController);

router.put("/:id", verifyToken, requestDevsRecordsUpdateController);

router.delete("/:id", verifyToken, requestDevsRecordsDeleteController);

module.exports = router;
