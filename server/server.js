const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const progressRoutes = require("./routes/progressRoutes");
const quizRoutes = require("./routes/quizRoutes");
const statisticsRoutes = require("./routes/statisticsRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname + "/.."));

mongoose
    .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mathmaster")
    .then(() => console.log("MongoDB დაკავშირებულია"))
    .catch(err => console.error("MongoDB შეცდომა:", err.message));

app.use("/api/auth", authRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/statistics", statisticsRoutes);

app.get("/", (req, res) => {
    res.sendFile("index.html", { root: __dirname + "/.." });
});

app.listen(PORT, () => {
    console.log(`MathMaster სერვერი მუშაობს პორტზე ${PORT}`);
});