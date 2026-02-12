const prisma = require("../../config/prisma");
const bcrypt = require("bcrypt");
const { generateToken } = require("../../utils/jwt");

const register = async ({ email, password, role }) => {
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        throw new Error("Email already existing");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            role: role || "WORKER",
        },
    });

    return user;
};

const login = async ({ email, password }) => {
    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        throw new Error("Invalid email");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid password");
    }

    const token = generateToken(user);
    return { token };
};

module.exports = {
    register,
    login,
};
