const express = require("express");
const router = express.Router();
const statisticsController = require("../controllers/statisticsController");

router.get("/", statisticsController.loadStatistics);

module.exports = router;