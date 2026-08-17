const taskService = require("../services/taskService");


// CREATE TASK
const createTask = async (req, res, next) => {

    try {

        const task = await taskService.createTask(
            req.body,
            req.user.user_id
        );

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: {
                task
            }
        });

    } catch (error) {
        next(error);
    }
};


// GET TASK BY ID
const getTaskById = async (req, res, next) => {

    try {

        const task = await taskService.getTaskById(
            req.params.taskId
        );

        res.status(200).json({
            success: true,
            message: "Task fetched successfully",
            data: {
                task
            }
        });

    } catch (error) {
        next(error);
    }
};


// GET MY ASSIGNED TASKS
const getMyTasks = async (req, res, next) => {

    try {

        const { status, priority, page, limit } = req.query;

        const result = await taskService.getMyTasks(
            req.user.user_id,
            { status, priority, page, limit }
        );

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: result
        });

    } catch (error) {
        next(error);
    }
};


// GET TASKS CREATED BY ME
const getCreatedTasks = async (req, res, next) => {

    try {

        const { status, priority, page, limit } = req.query;

        const result = await taskService.getCreatedTasks(
            req.user.user_id,
            { status, priority, page, limit }
        );

        res.status(200).json({
            success: true,
            message: "Created tasks fetched successfully",
            data: result
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE TASK
const updateTask = async (req, res, next) => {

    try {

        const task = await taskService.updateTask(
            req.params.taskId,
            req.body,
            req.user
        );
        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: {
                task
            }
        });

    } catch (error) {
        next(error);
    }
};


// DELETE TASK
const deleteTask = async (req, res, next) => {

    try {

        await taskService.deleteTask(
    req.params.taskId,
    req.user
);

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTask,
    getTaskById,
    getMyTasks,
    getCreatedTasks,
    updateTask,
    deleteTask
};