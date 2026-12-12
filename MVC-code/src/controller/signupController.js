import User from "../models/userSchema.js"
import { errRes,successRes } from "../utils/response.js"
const signupController = async (req,res) => {
    try {
        let body =req.body
        if (!body.email.trim() || !body.password.trim()) {
        return    errRes(400,false,"all fields are required",res)
        }
        const user =new User(body)
        await user.save()
       return successRes(200,true,"user signup successfully",res)
    } catch (error) {
        errRes(400, false, error.message, res)
    }
}

export {signupController}