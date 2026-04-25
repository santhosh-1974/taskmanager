const {notFoundError}=require('../errors/errors')
const Task=require('../models/taskSchema');
const {StatusCodes}=require('http-status-codes');
const getAllTasks=async(req,res)=>{
    const {status,sort,search,page,limit}=req.query;
    const tasks=await Task.find({createdBy:req.user._id});
    res.status(StatusCodes.OK).json({tasks:tasks});
}
const createTask=async(req,res)=>{
    req.body.createdBy=req.user._id;
    const task=await Task.create(req.body);
    res.status(StatusCodes.CREATED).json({task:task});
}
const getSingleTask=async(req,res)=>{
    const id=req.params.id;
    const task=await Task.findById(id);
    if(!task)throw new notFoundError('Task Not Found')
    res.status(StatusCodes.OK).json({task:task});
}
const updateTask=async(req,res)=>{
    const id=req.params.id;
    const task=await Task.findByIdAndUpdate(id,req.body);
    if(!task)throw new notFoundError('Task Not Found');
    res.status(StatusCodes.OK).json({task:task});
}
const deleteTask=async (req,res)=>{
    const id=req.params.id;
    const task=await Task.findByIdAndDelete(id);
    if(!task)throw new notFoundError('Task Not Found')
    res.status(StatusCodes.OK).json({message:"task deleted successfully"});
}
module.exports={getAllTasks,createTask,getSingleTask,updateTask,deleteTask};