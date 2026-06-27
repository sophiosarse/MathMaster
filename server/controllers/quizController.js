const Progress = require("../models/Progress");

exports.saveQuizResult = async (req, res) => {
    try {
        const { userId, topic, score, percent } = req.body;

        if (!userId) {
            return res.status(400).json({ message: "მომხმარებელი ვერ მოიძებნა" });
        }

        const progress = await Progress.findOne({ userId }) || new Progress({ userId });

        progress.quizResults = {
            ...progress.quizResults,
            [topic]: { score, percent, date: new Date() }
        };

        await progress.save();

        res.json({ message: "ტესტის შედეგი შენახულია", progress });
    } catch (error) {
        res.status(500).json({ message: "ტესტის შედეგის შენახვა ვერ მოხერხდა", error: error.message });
    }
};