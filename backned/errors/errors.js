const {StatusCodes}=require('http-status-codes');
class customAPIError extends Error{
    constructor(message){
        super(message);
    }
}
class badRequestError extends customAPIError{
    constructor(message){
        super(message);
        this.statusCode=StatusCodes.BAD_REQUEST;
    }
}
class unAuthenticatedError extends customAPIError{
    constructor(message){
        super(message);
        this.statusCode=StatusCodes.UNAUTHORIZED;
    }
}
class notFoundError extends customAPIError{
    constructor(message){
        super(message);
        this.statusCode=StatusCodes.NOT_FOUND;
    }
}
module.exports={unAuthenticatedError,customAPIError,badRequestError,notFoundError};