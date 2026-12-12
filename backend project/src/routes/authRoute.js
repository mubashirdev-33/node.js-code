import express from 'express'
import {verifyOTP,resendOTP,forgotpassword,resetPassword} from '../controllers/authcontoller.js'

const authRoute = express.Router()

authRoute.post("/resendotp",resendOTP)
authRoute.post("/verifyotp",verifyOTP)
authRoute.post("/forgotpassword",forgotpassword)
authRoute.post("/resetpassword", resetPassword);

export default authRoute