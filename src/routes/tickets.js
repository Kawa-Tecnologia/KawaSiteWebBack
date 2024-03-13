const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const {
    ticketsController,
    ticketsIdController,
    ticketsCreateController,
    ticketsUpdateController,
} = require("../controllers/tickets");
router.get("/", verifyToken, ticketsController);

router.get("/:id", verifyToken, ticketsIdController);

router.post("/", verifyToken, ticketsCreateController);

router.put("/:id", verifyToken, ticketsUpdateController);

module.exports = router;
