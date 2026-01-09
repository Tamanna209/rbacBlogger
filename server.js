require("dotenv").config();
const express=require("express");
const dbCondfig = require("./config/db.config");
const userRouter = require("./routes/users.routes");
const postRouter = require("./routes/posts.routes");
const server=express();

const PORT=process.env.PORT;
//middlewares
server.use(express.json());


//Routes
server.use("/api/v1", userRouter)

server.use("/api/blog", postRouter)

server.listen(PORT, async()=>{
    console.log("Hey");
    
    await dbCondfig();
    console.log(`Server created and listening at http://localhost:${PORT}`);
    
})