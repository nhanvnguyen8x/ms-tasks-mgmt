const Joi = require("joi");

const createTaskSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    assignedToId: Joi.number().required(),
});

module.exports = {
    createTaskSchema,
};
