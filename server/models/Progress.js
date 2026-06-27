const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    xp: {
        type: Number,
        default: 0
    },
    completed: [{
        type: String
    }],
    quizResults: {
        type: Object,
        default: {}
    }
}, { timestamps: true });

module.exports = mongoose.model("Progress", progressSchema);