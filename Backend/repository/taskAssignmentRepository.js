const Task = require("../models/task");


const assignUsersToTask = async (taskId, userIds) => {

    return await Task.findByIdAndUpdate(
        taskId,
        {
            $addToSet: {
                assignedTo: {
                    $each: userIds
                }
            }
        },
        {
            new: true,
            runValidators: true
        }
    )
        .populate("createdBy", "name email role")
        .populate("assignedTo", "name email role");
};



const unassignUsers = async (taskId, userIds) => {

    return await Task.findByIdAndUpdate(
        taskId,
        {
            $pull: {
                assignedTo: {
                    $in: userIds
                }
            }
        },
        {
            new: true
        }
    )
        .populate("createdBy", "name email role")
        .populate("assignedTo", "name email role");
};



module.exports = {
    assignUsersToTask,
    unassignUsers
};