const taskService = require("./task.service");
const {createTaskSchema} = require("./task.validator");

const createTask = async (req, res) => {
    const { error, value } = createTaskSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: error.details[0].message,
        });
    }

    try {
        const task = await taskService.createTask(req.body, req.user);
        res.status(201).json(task);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getTasks = async (req, res) => {
    try {
        const tasks = await taskService.getTasks(req.user);
        res.json(tasks);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = {
    createTask,
    getTasks,
};
