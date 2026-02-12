const authService = require("./auth.service");
const {loginSchema, registerSchema} = require("./auth.validator");

const register = async (req, res) => {
    const { error, value } = registerSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: error.details[0].message,
        });
    }

    try {
        const user = await authService.register(req.body);

        res.status(201).json({
            message: "User registered successfully",
            data: {
                id: user.id,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const login = async (req, res) => {
    const { error, value } = loginSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: error.details[0].message,
        });
    }

    try {
        const result = await authService.login(req.body);

        res.json(result);
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

module.exports = {
    register,
    login,
};
