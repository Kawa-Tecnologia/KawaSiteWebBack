const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const {
  notificationIdController,
  notificationsPerUserController,
  notificationCreateController,
  notificationUpdateController,
  notificationDeleteController,
} = require("../controllers/notifications");
const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
  windowMs: 60000,
  max: 5,
  message:
    "Muitas tentativas de login a partir deste IP, tente novamente mais tarde.",
  reset: "10 minutes",
});
router.get("/", verifyToken, notificationsPerUserController);

router.get("/:id", verifyToken, notificationIdController);

router.post("/", limiter, verifyToken, notificationCreateController);

router.put("/:id",  limiter, verifyToken, notificationUpdateController);
router.put("/",  limiter, verifyToken, notificationUpdateController);

router.delete("/:id", verifyToken, notificationDeleteController);

module.exports = router;
