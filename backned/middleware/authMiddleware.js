require('dotenv').config();
const {unAuthenticatedError}=require('../errors/errors')
const jwt=require('jsonwebtoken');
const User=require('../models/userSchema');
const auth=async (req,res,next)=>{
    const authHeader=req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        throw new unAuthenticatedError('Invalid JWT token');
    }
    const token=authHeader.split(' ')[1];
    try{
        const payload=await jwt.verify(token,process.env.JWT_SECRET);
        const user=await User.findById(payload.id).select('-password')
        req.user=user;
        next();
    }catch(err){
        throw new Error(err.message);
    }
}
module.exports=auth;