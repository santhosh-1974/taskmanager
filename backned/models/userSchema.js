require('dotenv').config();
const mongoose=require('mongoose');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const userSchema=new mongoose.Schema({
    email:{
        type:String,
        required:[true,'Please provide Email'],
        unique:true,
        match:[/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            'Please provide valid Email'],
    },
    password:{
        type:String,
        required:[true,'Please provide password'],
        minlength:6
    }
});
userSchema.pre('save',async function(){
    if(!this.isModified('password'))return;
    this.password=await bcrypt.hash(this.password,10);
})
userSchema.methods.createToken=async function(){
    const payload={
        id:this._id,
        email:this.email
    }
    const token=jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:process.env.JWT_LIFETIME});
    return token;
}
userSchema.methods.comparePasswords=async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password);
}
module.exports=mongoose.model('User',userSchema);
