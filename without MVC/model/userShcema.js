import mongoose from "mongoose";


const userShcema =new mongoose.Schema({
    username : String,
    age : Number,
 email :{
    type : String,
    required : [true,"plz enter email!"],
    unique : true
 },
  password :{
    type : String ,
    required : [true,"plz enter password!"],
   
 }
})

const usermodel =  mongoose.model("user",userShcema)
export default usermodel