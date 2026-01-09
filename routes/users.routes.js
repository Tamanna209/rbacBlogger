const express=require("express");
const { createUser, loginUser, userEdit } = require("../controller/users.controller");
const auth = require("../middlewares/auth.middleware");
const accessControl = require("../middlewares/accessControl");
const userRouter=express.Router();

userRouter.post("/user", createUser);
userRouter.post("/login", loginUser);
userRouter.get("/edit",auth, accessControl  , userEdit);
module.exports=userRouter;