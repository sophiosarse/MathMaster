const express = require("express");
const router = express.Router();
const progressController = require("../controllers/progressController");

router.post("/save", progressController.saveProgress);
router.get("/load/:username", progressController.loadProgress);

module.exports = router;