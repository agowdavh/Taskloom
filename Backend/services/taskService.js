const taskRepository = require("../repository/taskRepository");
const {
    canUpdateTask,
    canDeleteTask
} = require("./taskAutherizationService");
const activityService = require(
    "./activityService"
);

// CREATE TASK
const createTask = async (taskData, userId) => {

    const task = {
        ...taskData,
        createdBy: userId
    };

    const createdTask =
        await taskRepository.createTask(task);


    await activityService.createActivity({
        taskId: createdTask._id,
        userId: userId,
        action: "TASK_CREATED",
        description: "Task created"
    });


    return createdTask;
};


// GET TASK BY ID
const getTaskById = async (taskId) => {

    const task = await taskRepository.findById(taskId);

    if (!task) {
        const error = new Error("Task not found");
        error.statusCode = 404;
        throw error;
    }

    return task;
};


// GET MY ASSIGNED TASKS
const getMyTasks = async (userId, options) => {

    return await taskRepository.findTasksByUser(userId, options);
};


// GET TASKS CREATED BY ME
const getCreatedTasks = async (userId, options) => {

    return await taskRepository.findTaskCreatedByUser(userId, options);
};


// UPDATE TASK
const updateTask = async (taskId, updateData, user) => {

    const task = await taskRepository.findById(taskId);

    if (!task) {

        const error = new Error("Task not found");
        error.statusCode = 404;

        throw error;
    }


    // ADMIN can update anything, MANAGER can update tasks they created,
    // MEMBER can update tasks assigned to them
    if (!canUpdateTask(task, user)) {

        const error = new Error(
            "You are not authorized to update this task"
        );

        error.statusCode = 403;

        throw error;
    }

    const userId = user.user_id;


    // Store old values
    const oldStatus = task.status;
    const oldPriority = task.priority;


    // Update task
    const updatedTask =
        await taskRepository.updateTask(
            taskId,
            updateData
        );


    // STATUS CHANGE
    if (
        updateData.status &&
        updateData.status !== oldStatus
    ) {

        await activityService.createActivity({

            taskId: taskId,

            userId: userId,

            action: "STATUS_CHANGED",

            description:
                `Status changed from ${oldStatus} to ${updateData.status}`,

            metadata: {
                oldStatus: oldStatus,
                newStatus: updateData.status
            }
        });
    }


    // PRIORITY CHANGE
    if (
        updateData.priority &&
        updateData.priority !== oldPriority
    ) {

        await activityService.createActivity({

            taskId: taskId,

            userId: userId,

            action: "PRIORITY_CHANGED",

            description:
                `Priority changed from ${oldPriority} to ${updateData.priority}`,

            metadata: {
                oldPriority: oldPriority,
                newPriority: updateData.priority
            }
        });
    }


    // GENERAL UPDATE
    if (
        !updateData.status &&
        !updateData.priority
    ) {

        await activityService.createActivity({

            taskId: taskId,

            userId: userId,

            action: "TASK_UPDATED",

            description: "Task details updated",

            metadata: {
                updatedFields: Object.keys(updateData)
            }
        });
    }


    return updatedTask;
};

// DELETE TASK
const deleteTask = async (taskId, user) => {

    const task = await taskRepository.findById(taskId);

    if (!task) {
        const error = new Error("Task not found");
        error.statusCode = 404;
        throw error;
    }

    if (!canDeleteTask(task, user)) {
        const error = new Error(
            "You are not authorized to delete this task"
        );

        error.statusCode = 403;

        throw error;
    }

    return await taskRepository.deleteTask(taskId);
};


module.exports = {
    createTask,
    getTaskById,
    getMyTasks,
    getCreatedTasks,
    updateTask,
    deleteTask
};