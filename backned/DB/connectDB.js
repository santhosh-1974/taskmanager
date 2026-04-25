const mongoose=require('mongoose');
const connectDB=async(url)=>{
    try{
        await mongoose.connect(url);
        console.log("connected to DB...")
    }catch(err){
        console.error(`MongoDB connection Error : ${err.message}`)
        process.exit(1);
    }
}
module.exports=connectDB;