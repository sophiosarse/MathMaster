const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Progress = require("../models/Progress");
const Achievement = require("../models/Achievement");

function createToken(user) {
    return jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET || "mathmaster_secret_key",
        { expiresIn: "7d" }
    );
}

exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "შეავსე ყველა ველი" });
        }

        if (username.length < 3) {
            return res.status(400).json({ message: "მომხმარებლის სახელი მინიმუმ 3 სიმბოლო უნდა იყოს" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "პაროლი მინიმუმ 6 სიმბოლო უნდა იყოს" });
        }

        const existingUser = await User.findOne({ username });

        if (existingUser) {
            return res.status(400).json({ message: "ეს მომხმარებლის სახელი უკვე გამოყენებულია" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            password: hashedPassword,
            xp: 0,
            level: 1
        });

        await Progress.create({
            username: user.username,
            xp: 0,
            completed: [],
            quizResults: {}
        });

        await Achievement.create({
            username: user.username,
            unlocked: []
        });

        res.status(201).json({
            message: "რეგისტრაცია წარმატებულია",
            token: createToken(user),
            user: {
                id: user._id,
                username: user.username,
                xp: user.xp,
                level: user.level
            }
        });
    } catch (error) {
        res.status(500).json({ message: "რეგისტრაცია ვერ მოხერხდა", error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "შეავსე ყველა ველი" });
        }

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(404).json({ message: "მომხმარებელი ვერ მოიძებნა" });
        }

        const passwordIsCorrect = await bcrypt.compare(password, user.password);

        if (!passwordIsCorrect) {
            return res.status(401).json({ message: "პაროლი არასწორია" });
        }

        res.json({
            message: "შესვლა წარმატებულია",
            token: createToken(user),
            user: {
                id: user._id,
                username: user.username,
                xp: user.xp,
                level: user.level
            }
        });
    } catch (error) {
        res.status(500).json({ message: "შესვლა ვერ მოხერხდა", error: error.message });
    }
};