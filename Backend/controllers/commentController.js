const commentService = require("../services/commentService");


// ADD COMMENT
const addComment = async (req, res, next) => {

    try {

        const comment =
            await commentService.addComment(
                req.params.taskId,
                req.user.user_id,
                req.body.message
            );


        res.status(201).json({
            success: true,
            message: "Comment added successfully",
            data: {
                comment
            }
        });

    } catch (error) {

        next(error);
    }
};


// GET COMMENTS
const getComments = async (req, res, next) => {

    try {

        const comments =
            await commentService.getComments(
                req.params.taskId
            );


        res.status(200).json({
            success: true,
            message: "Comments fetched successfully",
            data: {
                comments
            }
        });

    } catch (error) {

        next(error);
    }
};


// UPDATE COMMENT
const updateComment = async (req, res, next) => {

    try {

        const comment =
            await commentService.updateComment(
                req.params.commentId,
                req.user.user_id,
                req.body.message
            );


        res.status(200).json({
            success: true,
            message: "Comment updated successfully",
            data: {
                comment
            }
        });

    } catch (error) {

        next(error);
    }
};


// DELETE COMMENT
const deleteComment = async (req, res, next) => {

    try {

        await commentService.deleteComment(
            req.params.commentId,
            req.user.user_id
        );


        res.status(200).json({
            success: true,
            message: "Comment deleted successfully"
        });

    } catch (error) {

        next(error);
    }
};


module.exports = {
    addComment,
    getComments,
    updateComment,
    deleteComment
};