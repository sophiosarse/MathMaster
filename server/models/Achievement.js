const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    unlocked: [{
        type: String
    }]
}, { timestamps: true });

module.exports = mongoose.model("Achievement", achievementSchema);