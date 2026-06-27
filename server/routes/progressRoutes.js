const express = require("express");
const router = express.Router();
const progressController = require("../controllers/progressController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/save", authMiddleware, progressController.saveProgress);
router.get("/load", authMiddleware, progressController.loadProgress);

module.exports = router;