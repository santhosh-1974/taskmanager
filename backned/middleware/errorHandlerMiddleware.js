const {StatusCodes}=require('http-status-codes')
const errorHandlerMiddleware=(err,req,res,next)=>{
    let customError={
        message:err.message||'Something went wrong please try again later',
        statusCode:err.statusCode||StatusCodes.INTERNAL_SERVER_ERROR
    }
    if(err.name=='ValidationError'){
        customError.message=Object.values(err.errors).map(item=>item.message).join(',');
        customError.statusCode=StatusCodes.BAD_REQUEST;
    }
    if(err.code && err.code==11000){
        customError.message=`Duplicate value entered for ${Object.keys(err.keyValue)} field`
        customError.statusCode=400
    }
    if(err.name==='CastError'){
        customError.message=`Invalid ${err.path}: ${err.value}`
        customError.statusCode=404
    }
    return res.status(customError.statusCode).json({message:customError.message});
}
module.exports=errorHandlerMiddleware;