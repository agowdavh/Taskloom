const mongoose=require("mongoose");

const userScema=new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:true,
        minlength:2,
        maxlength:50
    },
    email:{
        type:String,
        unique:true,
        required:true,
        trim:true,
        lowercase:true,

    },
    password:{
        type:String,
        required:true,

    },
    role:{
        type:String,
        enum:["ADMIN","MEMBER","MANAGER"],
         default: "MEMBER"
    }
},{
    timestamps:true
})

const User=mongoose.model("User",userScema);
module.exports=User;