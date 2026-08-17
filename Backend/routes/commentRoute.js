const express = require("express");

const commentController =
    require("../controllers/commentController");

const authMiddleware =
    require("../middleware/authMiddleware");

const validate = require("../middleware/validate");
const { addCommentSchema, updateCommentSchema } =
    require("../validators/commentValidator");

const router = express.Router();


// ADD COMMENT
router.post(
    "/tasks/:taskId/comments",
    authMiddleware,
    validate(addCommentSchema),
    commentController.addComment
);


// GET COMMENTS
router.get(
    "/tasks/:taskId/comments",
    authMiddleware,
    commentController.getComments
);


// UPDATE COMMENT
router.put(
    "/comments/:commentId",
    authMiddleware,
    validate(updateCommentSchema),
    commentController.updateComment
);


// DELETE COMMENT
router.delete(
    "/comments/:commentId",
    authMiddleware,
    commentController.deleteComment
);


module.exports = router;