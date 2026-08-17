const authService=require("../services/authService")


const registerUser=async (req,res,next)=>{

    try{
      const result=  await authService.registerUser(req.body);

        res.status(201).json({
             message:"user added successfully",
          data:{ 
            id:result._id,
            name:result.name,
            email:result.email,
            role:result.role

        }
    })

    }
    catch(err){
        next(err);
    }


}

const loginUser=async (req,res,next)=>{

    try{

        const result=await authService.loginUser(req.body);
        res.status(200).json({
            success:true,
            message:"login successfully",
            data:{
                user:{
                    id:result.user._id,
                    name:result.user.name,
                    email:result.user.email,
                    role:result.user.role
                }
                ,
                accessToken:result.accessToken
            }
        })




    }
    catch(error){
        next(error)
    }


}

const listUsers=async (req,res,next)=>{

    try{
        const users=await authService.listUsers();

        res.status(200).json({
            success:true,
            message:"Users fetched successfully",
            data:{ users }
        });
    }
    catch(error){
        next(error);
    }
}

module.exports={registerUser,loginUser,listUsers};