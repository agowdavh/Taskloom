const isTaskCreator = (task, userId) => {

    return task.createdBy._id.toString() === userId.toString();
};


const isTaskAssignedToUser = (task, userId) => {

    return task.assignedTo.some(
        user => user._id.toString() === userId.toString()
    );
};


const canUpdateTask = (task, user) => {

    // ADMIN can update anything
    if (user.role === "ADMIN") {
        return true;
    }

    // MANAGER can update tasks created by them
    if (
        user.role === "MANAGER" &&
        isTaskCreator(task, user.user_id)
    ) {
        return true;
    }

    // MEMBER can update a task assigned to them
    if (
        user.role === "MEMBER" &&
        isTaskAssignedToUser(task, user.user_id)
    ) {
        return true;
    }

    return false;
};


const canDeleteTask = (task, user) => {

    // ADMIN can delete anything
    if (user.role === "ADMIN") {
        return true;
    }

    // MANAGER can delete their own tasks
    if (
        user.role === "MANAGER" &&
        isTaskCreator(task, user.user_id)
    ) {
        return true;
    }

    return false;
};


module.exports = {
    isTaskCreator,
    isTaskAssignedToUser,
    canUpdateTask,
    canDeleteTask
};