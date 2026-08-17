const express = require("express");

const activityController = require(
    "../controllers/activityController"
);

const authMiddleware = require(
    "../middleware/authMiddleware"
);

const router = express.Router();

router.get(
    "/tasks/:taskId/activities",
    authMiddleware,
    activityController.getTaskActivities
);

module.exports = router;