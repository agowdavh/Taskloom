const express = require("express");
const taskController = require("../controllers/taskController");
const authMiddleware  = require("../middleware/authMiddleware");
const authRoles=require("../middleware/roleMiddleware");
const taskAssignmentController=require("../controllers/taskAssignmentController")
const validate=require("../middleware/validate")
const { createTaskSchema, updateTaskSchema, assignUsersSchema }=require("../validators/taskValidator")
const router = express.Router();


// CREATE TASK
router.post(
    "/tasks",
    authMiddleware,authRoles("ADMIN","MANAGER"),
    validate(createTaskSchema),
    taskController.createTask
);


// GET MY ASSIGNED TASKS
router.get(
    "/tasks/my-tasks",
    authMiddleware,
    taskController.getMyTasks
);


// GET TASKS CREATED BY ME
router.get(
    "/tasks/created",
    authMiddleware,
    taskController.getCreatedTasks
);


// GET TASK BY ID
router.get(
    "/tasks/:taskId",
    authMiddleware,
    taskController.getTaskById
);

// ASSIGN MULTIPLE USERS
router.post(
    "/tasks/:taskId/assign",
    authMiddleware,
    authRoles("ADMIN", "MANAGER"),
    validate(assignUsersSchema),
    taskAssignmentController.assignUsersToTask
);


// REMOVE USER FROM TASK
router.delete(
    "/tasks/:taskId/assign/:userId",
    authMiddleware,
    authRoles("ADMIN", "MANAGER"),
    taskAssignmentController.removeUserFromTask
);


// UPDATE TASK
router.put(
    "/tasks/:taskId",
    authMiddleware,
    validate(updateTaskSchema),
    taskController.updateTask
);


// DELETE TASK
router.delete(
    "/tasks/:taskId",
    authMiddleware,
    taskController.deleteTask
);




module.exports = router;