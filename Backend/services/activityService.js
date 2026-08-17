const activityRepository = require(
    "../repository/activityRepository"
);


const createActivity = async ({
    taskId,
    userId,
    action,
    description,
    metadata
}) => {

    return await activityRepository.createActivity({
        task: taskId,
        user: userId,
        action,
        description,
        metadata
    });
};


const getTaskActivities = async (taskId) => {

    return await activityRepository.findByTask(taskId);
};


module.exports = {
    createActivity,
    getTaskActivities
};