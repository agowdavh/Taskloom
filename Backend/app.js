const express=require("express");
const authRouter=require("./routes/authRoute");
const errorMiddleware =require("./middleware/errorHandler");
const taskRouter=require("./routes/taskRoute");
const coomentRoute=require("./routes/commentRoute")
const activityRoute=require("./routes/activityRoute")
const app=express();
const cors = require("cors");

   app.use(cors({
     origin: process.env.CLIENT_URL || "http://localhost:5173",
     methods: ["GET", "POST", "PUT", "DELETE"],
     allowedHeaders: ["Content-Type", "Authorization"]
   }));
app.use(express.json())
app.use(authRouter)
app.use(taskRouter)
app.use(coomentRoute)
app.use(activityRoute)
app.use(errorMiddleware)

module.exports=app;