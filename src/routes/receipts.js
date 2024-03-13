const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const {
  receiptIdController,
  receiptsPerParamsController,
  receiptCreateController,
  receiptUpdateController,
  receiptDeleteController,
  receiptUpdateForReceiveController,
  receiptsForExcelController
} = require("../controllers/receipts");
const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
  windowMs: 60000,
  max: 5,
  message:
    "Muitas tentativas de login a partir deste IP, tente novamente mais tarde.",
  reset: "10 minutes",
});
router.get("/", verifyToken, receiptsPerParamsController);

router.get("/:id", verifyToken, receiptIdController);
router.post("/export-excel", verifyToken, receiptsForExcelController);

router.post("/", limiter, verifyToken, receiptCreateController);

router.put("/:id",  limiter, verifyToken, receiptUpdateController);
router.put("/",  limiter, verifyToken, receiptUpdateForReceiveController);

router.delete("/:id", verifyToken, receiptDeleteController);

module.exports = router;
