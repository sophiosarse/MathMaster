const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({
    username: { type: String, required: true },
    unlocked: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model("Achievement", achievementSchema);