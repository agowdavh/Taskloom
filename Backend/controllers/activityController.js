const activityService = require("../services/activityService");

const getTaskActivities = async (req, res, next) => {

    try {

        const activities =
            await activityService.getTaskActivities(
                req.params.taskId
            );

        res.status(200).json({
            success: true,
            message: "Activity history fetched successfully",
            data: {
                activities
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getTaskActivities
};