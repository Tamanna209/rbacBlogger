const postModel = require("../models/posts.model");
const UserModel = require("../models/users.model");

//create post
const createPost = async (req, res) => {
  try {
    const { title, desc } = req.body;

    if (!title || !desc) {
      return res.status(400).json({
        message: "Please create the post with all fields",
      });
    }

    const post = new postModel({
      title: title,
      desc: desc,
      user: req.user.id,
    });

    const user = await UserModel.findOne({ _id: req.user.id });

    await post.save();
    return res.status(201).json({
      message: `Hey ${user.username} your post created successfully`,
      post,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Post not created",
    });
  }
};


//see all the posts
const getAllPosts=async(req,res)=>{
    const posts=await postModel.find().populate('user', ' username email');
    if(posts.length ==0){
        return res.status(400).json({
            message:'No Post'
        })
    }
    return res.status(200).json({
        message:'All posts fetched',
        posts
    })
}

//edit post

module.exports={createPost, getAllPosts}