const User=require('../models/userSchema');
const {StatusCodes}=require('http-status-codes')
const login=async(req,res)=>{
    const {email,password}=req.body;
    const user=await User.findOne({email:email});
    if(!user)throw new Error('user not found');
    const isMatch=await user.comparePasswords(password);
    if(!isMatch)throw new Error('wrong password');
    const token=await user.createToken();
    res.cookie('token',token,{
        httpOnly:true,
        secure:true,
        sameSite:"strict",
        maxAge:86400
    });
    res.status(StatusCodes.ACCEPTED).json({message:"login successful",token:token});
}
const register=async(req,res)=>{
    const {email,password}=req.body;
    const user=await User.create({email:email,password:password});
    res.status(StatusCodes.ACCEPTED).json({message:"register successful"});
}
module.exports={login,register};