const accessControl=async(req, res, next)=>{
    if(req.user.role != 'admin'){
        return res.json({
            message:'Only admin can have access'
        })
    }
    next();
}

module.exports=accessControl;