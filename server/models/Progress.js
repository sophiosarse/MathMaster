const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
    username: { type: String, required: true },
    xp: { type: Number, default: 0 },
    completed: [{ type: String }],
    quizResults: { type: Object, default: {} }
}, { timestamps: true });

module.exports = mongoose.model("Progress", progressSchema);