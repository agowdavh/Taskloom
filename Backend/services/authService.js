const userRepository=require("../repository/authRepository");
const bcrypt=require("bcrypt");
const {getAccessToken}=require("../utils/jwt")
const registerUser=async ({name,email,password,role}) => {

    email=email.toLowerCase().trim();
    const db_user=await userRepository.findByEmail(email);
    if(db_user){
        const error=new Error("user already exists");
        error.statusCode=409;
        throw error;
    }
   const  hashPassword=await bcrypt.hash(password,10);

    return await userRepository.createUser({
        name:name,
        email:email,
        password:hashPassword,
        role:role
    });

}

const loginUser=async ({email,password})=>{

const db_user=await userRepository.findByEmail(email);

if(!db_user){
    const error=new Error("user not found");
    error.statusCode=404;
    throw error;
}

const isPassowrdValid=await bcrypt.compare(password,db_user.password);

if(!isPassowrdValid){
    const error=new Error("invalid email/password");
    error.statusCode=401;
    throw error;
}

const accessToken=getAccessToken(db_user);

return {
    user:db_user,
    accessToken:accessToken
}

}

const listUsers=async ()=>{
    return await userRepository.findAllUsers();
}

module.exports={registerUser,loginUser,listUsers}