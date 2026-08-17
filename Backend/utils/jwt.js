const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
require("dotenv").config()
const getAccessToken=(user)=>{

return jwt.sign({
    user_id:user._id,
    email:user.email,
    role:user.role
}
,
process.env.JWT_SECRET
,
{
    expiresIn:process.env.JWT_EXPIRES_IN||"1d"
}

)

}

module.exports={getAccessToken}