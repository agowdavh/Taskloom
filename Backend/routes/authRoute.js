const express=require("express");
const authController=require("../controllers/authController")
const router=express.Router();
const errorMiddleware=require("../middleware/errorHandler")
const authMiddleware =require("../middleware/authMiddleware")
const validate=require("../middleware/validate")
const { registerSchema, loginSchema }=require("../validators/authValidator")
router.post("/users/register",validate(registerSchema),authController.registerUser);
router.post("/users/login",validate(loginSchema),authController.loginUser);
router.get("/users", authMiddleware, authController.listUsers);

router.get("/users/profile", authMiddleware, (req, res) => {

    res.status(200).json({
        success: true,
        message: "Profile fetched successfully",
        data: {
            user: req.user
        }
    });
});


module.exports=router;