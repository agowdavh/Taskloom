const commentRepository = require("../repository/commentRepository");
const activityService = require("./activityService");

const addComment = async (taskId, userId, message) => {

    const comment = await commentRepository.createComment({
        task: taskId,
        user: userId,
        message
    });

    await activityService.createActivity({
        taskId,
        userId,
        action: "COMMENT_ADDED",
        description: "Comment added",
        metadata: {
            commentId: comment._id
        }
    });

    return comment;
};



// GET COMMENTS
const getComments = async (taskId) => {

    return await commentRepository.findByTaskId(taskId);
};


// UPDATE COMMENT
const updateComment = async (
    commentId,
    userId,
    message
) => {

    const comment =
        await commentRepository.findById(commentId);


    if (!comment) {

        const error = new Error("Comment not found");
        error.statusCode = 404;

        throw error;
    }


    // Only comment owner can update
    if (
        comment.user._id.toString() !==
        userId.toString()
    ) {

        const error = new Error(
            "You are not authorized to update this comment"
        );

        error.statusCode = 403;

        throw error;
    }


    const updatedComment =
        await commentRepository.updateComment(
            commentId,
            message
        );


    return updatedComment;
};


// DELETE COMMENT
const deleteComment = async (
    commentId,
    userId
) => {

    const comment =
        await commentRepository.findById(commentId);


    if (!comment) {

        const error = new Error("Comment not found");
        error.statusCode = 404;

        throw error;
    }


    // Only comment owner can delete
    if (
        comment.user._id.toString() !==
        userId.toString()
    ) {

        const error = new Error(
            "You are not authorized to delete this comment"
        );

        error.statusCode = 403;

        throw error;
    }


    await commentRepository.deleteComment(
        commentId
    );


    // Activity
    await activityService.createActivity({

        taskId: comment.task,

        userId: userId,

        action: "COMMENT_DELETED",

        description: "Comment deleted",

        metadata: {
            commentId: commentId
        }
    });


    return true;
};


module.exports = {
    addComment,
    getComments,
    updateComment,
    deleteComment
};