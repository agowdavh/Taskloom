const { required } = require("joi")
const mongoose=require("mongoose")

const commentSchema=new mongoose.Schema({
    task:{
       type: mongoose.Schema.Types.ObjectId,
        ref:"Task",
        required:true
    }
    ,user:{
         type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    message:{
        type:String,
        trim:true,
        minLength:1,
        maxLength:1000,
        required:true
    }
},{
    timestamps:true
})

const Comment=mongoose.model("Comment",commentSchema)
module.exports=Comment;