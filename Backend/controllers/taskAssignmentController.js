const taskAssignmentService = require(
    "../services/taskAssignmentService"
);


const assignUsersToTask = async (req, res, next) => {

    try {

        const task =
            await taskAssignmentService.assignUsersToTask(
                req.params.taskId,
                req.body.userIds,
                req.user
            );

        res.status(200).json({
            success: true,
            message: "Users assigned successfully",
            data: {
                task
            }
        });

    } catch (error) {
        next(error);
    }
};


const removeUserFromTask = async (req, res, next) => {

    try {

        const task =
            await taskAssignmentService.removeUserFromTask(
                req.params.taskId,
                req.params.userId,
                req.user
            );

        res.status(200).json({
            success: true,
            message: "User removed from task successfully",
            data: {
                task
            }
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    assignUsersToTask,
    removeUserFromTask
};