const Progress = require("../models/Progress");
const User = require("../models/User");

exports.loadStatistics = async (req, res) => {
    try {
        const users = await User.countDocuments();
        const progress = await Progress.find();

        const totalCompleted = progress.reduce((sum, item) => sum + item.completed.length, 0);
        const totalXp = progress.reduce((sum, item) => sum + item.xp, 0);

        res.json({
            users,
            totalCompleted,
            totalXp,
            averageXp: users ? Math.round(totalXp / users) : 0
        });
    } catch (error) {
        res.status(500).json({ message: "სტატისტიკის ჩატვირთვა ვერ მოხერხდა", error: error.message });
    }
};