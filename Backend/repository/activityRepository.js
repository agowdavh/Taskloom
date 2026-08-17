const Activity = require("../models/activity");


// Create activity
const createActivity = async (activityData) => {

    return await Activity.create(activityData);
};


// Get task activities
const findByTask = async (taskId) => {

    return await Activity.find({
        task: taskId
    })
        .populate("user", "name email role")
        .sort({ createdAt: 1 });
};


module.exports = {
    createActivity,
    findByTask
};