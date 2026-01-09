const jwt=require('jsonwebtoken');
//verify  token/authentication

const auth = async (req, res, next) => {
  let token;

  // if (
  //     req.headers.authorization &&
  //     req.headers.authorization.startsWith("Bearer")
  //   ) {

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
      token=req.headers.authorization.split(" ")[1];
      console.log(token);
      
    }
    
        
    
    if(!token){
        return res.status(400).json({
            message:'Please login first'
        })
    }
    try{
        
    decodedToken=await jwt.verify(token, process.env.SECRET_KEY);

    req.user=decodedToken;
    next();
    }catch(err){
        console.log(err);
        return res.json({
            message:'Invalid token'
        })
    }
};


module.exports=auth;
