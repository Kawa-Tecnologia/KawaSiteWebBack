const express = require("express");
const router = express.Router();
const verifyTokenTasks = require("../middlewares/auth_tasks");
const { updateReceipts } = require("../tasks/updateRecEipts");

router.post("/update-receipts", verifyTokenTasks, updateReceipts);

module.exports = router;
