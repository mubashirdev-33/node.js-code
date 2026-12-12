import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    username : String,
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
      type : String ,
      required:true,
      minLength : [8,"password must be 8 characters long"]
    }
})

const userModel = mongoose.model("user",userSchema)
export default userModel