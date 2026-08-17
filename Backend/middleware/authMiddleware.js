const jwt=require("jsonwebtoken")
const authMiddleware=(req,res,next)=>{

   try{
     const header=req.headers.authorization;

    if(!header){
        return res.status(401).json({
            success:false,
            message:"autharization is required"
        })
    }

    const token=header.split(" ")[1];
    if(!token){
        return res.status(401).json({
            success:false,
            message:"bearerr token missing"
        })
    }

    const decoded=jwt.verify(token,process.env.JWT_SECRET)

    req.user=decoded;
    next()
   }
   catch(error){
    next(error);
   }



}

module.exports=authMiddleware;