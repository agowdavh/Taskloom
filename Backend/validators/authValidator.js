const Joi = require("joi");

const registerSchema = Joi.object({
    name: Joi.string().trim().min(2).max(50).required(),
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().min(6).max(64).required(),
    role: Joi.string().valid("ADMIN", "MEMBER", "MANAGER")
});

const loginSchema = Joi.object({
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().required()
});

module.exports = { registerSchema, loginSchema };
