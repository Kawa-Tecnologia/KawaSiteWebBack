const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const LoginVerify = require("../controllers/loginVerify");

router.post("/", verifyToken, LoginVerify);

module.exports = router;
