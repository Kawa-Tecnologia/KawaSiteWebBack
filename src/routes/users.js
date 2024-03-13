const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const {
  userIdController,
  userCreateController,
  userUpdateController,
  userDeleteController,
  usersController,
  userRecoveryController,
  userUpdatePasswordController,
} = require("../controllers/user");
const verifyTokenDev = require("../middlewares/auth_developers");
const verifyTokenRecovery = require("../middlewares/auth_recovery");

router.get("/:id", verifyToken, userIdController);
router.get("/", verifyTokenDev, usersController);
router.post("/", verifyTokenDev, userCreateController);
router.post("/recovery-password", verifyTokenDev, userRecoveryController);
router.put(
  "/recovery-password/:email",
  verifyTokenRecovery,
  userUpdatePasswordController
);

router.put("/:id", verifyToken, userUpdateController);

router.delete("/:id", verifyToken, userDeleteController);

module.exports = router;
