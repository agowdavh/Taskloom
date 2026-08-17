const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
    {
        task: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Task",
            required: true,
            index: true
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        action: {
            type: String,
            enum: [
                "TASK_CREATED",
                "TASK_UPDATED",
                "TASK_DELETED",
                "USER_ASSIGNED",
                "USER_REMOVED",
                "STATUS_CHANGED",
                "PRIORITY_CHANGED",
                "COMMENT_ADDED",
                "COMMENT_DELETED"
            ],
            required: true
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        },

        metadata: {
            type: mongoose.Schema.Types.Mixed
        }
    },
    {
        timestamps: true
    }
);

const Activity = mongoose.model("Activity", activitySchema);

module.exports = Activity;