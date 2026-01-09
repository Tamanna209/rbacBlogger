const UserModel = require("../models/users.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
//create user
const createUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password || !role) {
      return res.status(400).json({
        message: "All fields must be required",
      });
    }
    if (password.length < 8) {
      return res.json({
        message: "Passsword must have 8 characters",
      });
    }
    const user = await UserModel.findOne({ email: email });
    if (user) {
      return res.status(400).json({
        message: "User already registered with this mail ID",
      });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    if (!hashedPass) {
      return res.json({
        mmessage: "Something went wrong",
      });
    }
    console.log(hashedPass);

    const newUser = new UserModel({
      username: username,
      email: email,
      password: hashedPass,
      role: role,
    });
    await newUser.save();

    return res.status(201).json({
      message: "User created successfully",
      newUser,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Something went wrong",
      err,
    });
  }
};

//login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }
    const user = await UserModel.findOne({ email: email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }
    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const token = await jwt.sign({ id: user._id , role:user.role}, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });

    return res.status(200).json({
        message:'User logged in successfully',
        token
    })
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};



//edit user
const userEdit=async(req, res)=>{
return res.json({
    message:'This is user edit api working'
})
}

module.exports = { createUser, loginUser , userEdit};
