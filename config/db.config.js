const mongoose=require("mongoose");


const dbCondfig=async()=>{
    try{
    await mongoose.connect(process.env.MONGODB_URL)
    console.log('Connected to Database successfully');
    }catch(er){
        console.log(er);
        
    }
  
    
}
module.exports=dbCondfig;