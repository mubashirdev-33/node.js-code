import User from "../model/userSchema.js";
import jwt from "jsonwebtoken";


const errorMiddleware = (err, req, res, next) => {

    console.log("error ---> in middleware",err);

    const statusCode = err.statusCode || 500;
    const message = err || err.message || "bad request"
    return res.status(statusCode).json({
        status:"false",
        message:message
    })
    
}

const authunticateUser = async (req,res,next) => {
 try {
      const token = req.headers.authorization &&
            req.headers.authorization.split(" ")[1];

        if (!token) {
            throw new Error("No Token Provided")
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        );

        
if(decoded){
    req.user = decoded
    next()
}
      

       
 } catch (error) {
    next(error.message)
 }
}


export {errorMiddleware,authunticateUser}