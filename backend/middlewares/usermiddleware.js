

const usermiddleware=(...allowedroles)=>{

    return (req,res,next)=>{
        if(!allowedroles.includes(req.user.role)){
            return res.status(404).json({message:"Access denied"})
        }
        next();
    }
}

module.exports=usermiddleware