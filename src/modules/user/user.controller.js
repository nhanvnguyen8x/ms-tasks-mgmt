const userService = require("./user.service");

const updateRole = async (req, res) => {
    try {
        const { role } = req.body;
        const user = await userService.updateUserRole(req.params.id, role);
        res.json(user);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await userService.getUsers();
        res.json(users);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = {
    updateRole,
    getUsers,
};
