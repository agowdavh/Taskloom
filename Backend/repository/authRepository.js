
const User=require("../models/user");

const findByEmail=async (email)=>{
   return await User.findOne({
        email:email
    });

}

const findUsersByIds = async (userIds) => {
    return await User.find({
        _id: { $in: userIds }
    });
};

const findAllUsers = async () => {
    return await User.find({}, "name email role");
};

const createUser=async (user)=>{
    return await User.create(user);
}

module.exports={findByEmail,createUser,findUsersByIds,findAllUsers};