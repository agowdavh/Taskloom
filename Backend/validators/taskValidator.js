const Joi = require("joi");

const createTaskSchema = Joi.object({
    title: Joi.string().trim().min(10).max(100).required(),
    description: Joi.string().trim().max(1000).allow(""),
    status: Joi.string().valid("TODO", "IN_PROGRESS", "COMPLETED"),
    priority: Joi.string().valid("LOW", "MEDIUM", "HIGH"),
    dueOn: Joi.date(),
    assignedTo: Joi.array().items(
        Joi.string().hex().length(24)
    )
});

const updateTaskSchema = Joi.object({
    title: Joi.string().trim().min(10).max(100),
    description: Joi.string().trim().max(1000).allow(""),
    status: Joi.string().valid("TODO", "IN_PROGRESS", "COMPLETED"),
    priority: Joi.string().valid("LOW", "MEDIUM", "HIGH"),
    dueOn: Joi.date()
}).min(1);

const assignUsersSchema = Joi.object({
    userIds: Joi.array().items(
        Joi.string().hex().length(24)
    ).min(1).required()
});

module.exports = { createTaskSchema, updateTaskSchema, assignUsersSchema };
