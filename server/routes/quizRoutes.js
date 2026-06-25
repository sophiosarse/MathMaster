const express = require("express");
const router = express.Router();
const quizController = require("../controllers/quizController");

router.post("/result", quizController.saveQuizResult);

module.exports = router;