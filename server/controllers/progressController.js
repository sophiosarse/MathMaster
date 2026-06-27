const Progress = require("../models/Progress");
const Achievement = require("../models/Achievement");
const User = require("../models/User");

function getLevel(xp) {
    if (xp >= 1000) return 5;
    if (xp >= 500) return 4;
    if (xp >= 250) return 3;
    if (xp >= 100) return 2;
    return 1;
}

exports.saveProgress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { xp, completed, quizResults, unlocked } = req.body;

        const progress = await Progress.findOneAndUpdate(
            { userId },
            { userId, xp, completed, quizResults },
            { new: true, upsert: true }
        );

        await Achievement.findOneAndUpdate(
            { userId },
            { userId, unlocked },
            { new: true, upsert: true }
        );

        await User.findByIdAndUpdate(
            userId,
            { xp, level: getLevel(xp) },
            { new: true }
        );

        res.json({ message: "პროგრესი შენახულია", progress });
    } catch (error) {
        res.status(500).json({
            message: "პროგრესის შენახვა ვერ მოხერხდა",
            error: error.message
        });
    }
};

exports.loadProgress = async (req, res) => {
    try {
        const userId = req.user.id;

        const progress = await Progress.findOne({ userId });
        const achievement = await Achievement.findOne({ userId });

        res.json({ progress, achievement });
    } catch (error) {
        res.status(500).json({
            message: "პროგრესის ჩატვირთვა ვერ მოხერხდა",
            error: error.message
        });
    }
};