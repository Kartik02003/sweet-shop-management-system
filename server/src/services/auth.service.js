const bcrypt = require("bcrypt");
const User = require("../models/User");

const registerUser = async ({ name, email, password }) => {
    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        return user;
    } catch (error) {
        // MongoDB duplicate key error
        if (error.code === 11000) {
            const err = new Error("EMAIL_EXISTS");
            throw err;
        }

        throw error;
    }
};

module.exports = { registerUser };
