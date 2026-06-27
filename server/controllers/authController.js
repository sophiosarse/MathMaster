const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Progress = require("../models/Progress");
const Achievement = require("../models/Achievement");

function createToken(user) {
    return jwt.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET || "mathmaster_secret_key",
        { expiresIn: "7d" }
    );
}

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "შეავსე ყველა ველი" });
        }

        if (name.length < 2) {
            return res.status(400).json({ message: "სახელი მინიმუმ 2 სიმბოლო უნდა იყოს" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "პაროლი მინიმუმ 6 სიმბოლო უნდა იყოს" });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(400).json({ message: "ამ ელ-ფოსტით ანგარიში უკვე არსებობს" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            xp: 0,
            level: 1
        });

        await Progress.create({
            userId: user._id,
            xp: 0,
            completed: [],
            quizResults: {}
        });

        await Achievement.create({
            userId: user._id,
            unlocked: []
        });

        res.status(201).json({
            message: "რეგისტრაცია წარმატებულია",
            token: createToken(user),
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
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
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "შეავსე ყველა ველი" });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(404).json({ message: "ამ ელ-ფოსტით მომხმარებელი ვერ მოიძებნა" });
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
                name: user.name,
                email: user.email,
                xp: user.xp,
                level: user.level
            }
        });
    } catch (error) {
        res.status(500).json({ message: "შესვლა ვერ მოხერხდა", error: error.message });
    }
};