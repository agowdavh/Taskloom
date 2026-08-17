const Comment=require("../models/comment");

const createComment=async (comment)=>{
    return await Comment.create(comment);
}

const findByTaskId=async (taskId)=>{
    return await Comment.find({
        task:taskId
    }).populate("user","name email role").sort({createdAt:-1});
}

const findById=async (commentId)=>{
    return await Comment.findById(commentId).populate("user","name email role");
}

const updateComment=async (commentId,message)=>{
    return await Comment.findByIdAndUpdate(
        commentId,
        { message },
        { new: true, runValidators: true }
    ).populate("user","name email role");
}

const deleteComment=async (commentId)=>{
    return await Comment.findByIdAndDelete(commentId);
}

module.exports={createComment,findByTaskId,findById,updateComment,deleteComment};