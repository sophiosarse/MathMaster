const Progress = require("../models/Progress");

exports.saveQuizResult = async (req, res) => {
    try {
        const { username, topic, score, percent } = req.body;
        const progress = await Progress.findOne({ username }) || new Progress({ username });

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