const mongoose=require('mongoose');
const taskSchema=new mongoose.Schema({
    title:{
        type:String,
        required:[true,'please provide title']
    },
    status:{
        type:String,
        required:[true,'please provide status'],
        enum:['Pending','In process','Completed'],
        default:'Pending'
    },
    dueDate:{
        type:Date
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        required:[true,'please provide user'],
        ref:'User'
    }
},{timestamps:true});
module.exports=mongoose.model('Task',taskSchema);