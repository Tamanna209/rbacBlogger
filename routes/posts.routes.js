const express=require("express");
const { createPost, getAllPosts } = require("../controller/posts.controller");
const auth = require("../middlewares/auth.middleware");
const postRouter=express.Router();

postRouter.post("/post", auth, createPost);
postRouter.get("/posts", auth, getAllPosts);

module.exports=postRouter;