const mongoose = require("mongoose");

const taskRepository = require("../repository/taskRepository");

const userRepository = require("../repository/authRepository");

const taskAssignmentRepository = require(
    "../repository/taskAssignmentRepository"
);


const assignUsersToTask = async (taskId, userIds, user) => {

    // Validate userIds
    if (!Array.isArray(userIds) || userIds.length === 0) {

        const error = new Error(
            "userIds must be a non-empty array"
        );

        error.statusCode = 400;

        throw error;
    }


    // Validate ObjectIds
    const invalidIds = userIds.filter(
        id => !mongoose.Types.ObjectId.isValid(id)
    );

    if (invalidIds.length > 0) {

        const error = new Error(
            "One or more user IDs are invalid"
        );

        error.statusCode = 400;

        throw error;
    }


    // Check task
    const task = await taskRepository.findById(taskId);

    if (!task) {

        const error = new Error("Task not found");

        error.statusCode = 404;

        throw error;
    }


    // Check users exist
    const users = await userRepository.findUsersByIds(userIds);

    if (users.length !== userIds.length) {

        const error = new Error(
            "One or more users do not exist"
        );

        error.statusCode = 404;

        throw error;
    }


    // ADMIN
    if (user.role === "ADMIN") {

        return await taskAssignmentRepository.assignUsersToTask(
            taskId,
            userIds
        );
    }


    // MANAGER
    if (user.role === "MANAGER") {

        const isCreator =
            task.createdBy._id.toString() ===
            user.user_id.toString();

        if (!isCreator) {

            const error = new Error(
                "You can only assign users to your own tasks"
            );

            error.statusCode = 403;

            throw error;
        }

        return await taskAssignmentRepository.assignUsersToTask(
            taskId,
            userIds
        );
    }


    // MEMBER
    const error = new Error(
        "You are not authorized to assign users"
    );

    error.statusCode = 403;

    throw error;
};



const removeUserFromTask = async (
    taskId,
    userId,
    user
) => {

    // Validate userId
    if (!mongoose.Types.ObjectId.isValid(userId)) {

        const error = new Error(
            "Invalid user ID"
        );

        error.statusCode = 400;

        throw error;
    }


    // Check task
    const task = await taskRepository.findById(taskId);

    if (!task) {

        const error = new Error("Task not found");

        error.statusCode = 404;

        throw error;
    }


    // ADMIN
    if (user.role === "ADMIN") {

        return await taskAssignmentRepository.unassignUsers(
            taskId,
            [userId]
        );
    }


    // MANAGER
    if (user.role === "MANAGER") {

        const isCreator =
            task.createdBy._id.toString() ===
            user.user_id.toString();

        if (!isCreator) {

            const error = new Error(
                "You can only manage assignments for your own tasks"
            );

            error.statusCode = 403;

            throw error;
        }

        return await taskAssignmentRepository.unassignUsers(
            taskId,
            [userId]
        );
    }


    // MEMBER
    const error = new Error(
        "You are not authorized to remove users"
    );

    error.statusCode = 403;

    throw error;
};


module.exports = {
    assignUsersToTask,
    removeUserFromTask
};