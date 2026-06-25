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
        const { username, xp, completed, quizResults, unlocked } = req.body;

        const progress = await Progress.findOneAndUpdate(
            { username },
            { username, xp, completed, quizResults },
            { new: true, upsert: true }
        );

        await Achievement.findOneAndUpdate(
            { username },
            { username, unlocked },
            { new: true, upsert: true }
        );

        await User.findOneAndUpdate(
            { username },
            { username, xp, level: getLevel(xp) },
            { new: true, upsert: true }
        );

        res.json({ message: "პროგრესი შენახულია", progress });
    } catch (error) {
        res.status(500).json({ message: "პროგრესის შენახვა ვერ მოხერხდა", error: error.message });
    }
};

exports.loadProgress = async (req, res) => {
    try {
        const progress = await Progress.findOne({ username: req.params.username });
        const achievement = await Achievement.findOne({ username: req.params.username });
        res.json({ progress, achievement });
    } catch (error) {
        res.status(500).json({ message: "პროგრესის ჩატვირთვა ვერ მოხერხდა", error: error.message });
    }
};