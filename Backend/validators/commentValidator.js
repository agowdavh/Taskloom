const Joi = require("joi");

const addCommentSchema = Joi.object({
    message: Joi.string().trim().min(1).max(1000).required()
});

const updateCommentSchema = Joi.object({
    message: Joi.string().trim().min(1).max(1000).required()
});

module.exports = { addCommentSchema, updateCommentSchema };
