const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:[true, 'Username is  required'],

    },
    email:{
        type:String,
        required:[true, 'Email is required'],
        unique:[true , 'Email must be unique']
    },
    password:{
        type:String,
        required:[true , 'Password is required'],
        minLength:8
    },

    role:{
        type:String,
        enum:['user', 'admin'],
        required:[true, 'Role must be defined']
    }
}, {timestamps:true})

const UserModel=mongoose.model('Users', userSchema);

module.exports=UserModel