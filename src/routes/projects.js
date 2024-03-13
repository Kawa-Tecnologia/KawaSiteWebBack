const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/auth");
const {
  projectsController,
  projectsIdController,
  projectsCreateController,
  projectsUpdateController,
  projectsActiveController
} = require("../controllers/projects");
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 60 * 60 * 1000, 
    max: 5, 
    message: 'Muitas tentativas a partir deste IP, tente novamente mais tarde.'
  });
router.get("/:user", verifyToken, projectsController);
router.get("/", verifyToken, projectsActiveController);

router.get("/:id", verifyToken, projectsIdController);

router.post("/", limiter, verifyToken, projectsCreateController);

router.put("/:id", limiter, verifyToken, projectsUpdateController);

module.exports = router;
