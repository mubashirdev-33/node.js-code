import User from "../model/userSchema.js";
import { v4 as uuidv4, v7 as uuidv7 } from "uuid";
import bcrypt from "bcryptjs";
import { successRes } from "../utils/response.js";
import { sendEmailOTP } from "../service/sendEmail.js";

const resendOTP = async (req, res, next) => {
  let body = req.body;
  try {
    if (!body.email) {
      throw new Error("email  is required");
    }

    const user = await User.findOne({ email: body.email });
    if (!user) {
      throw new Error("user not found");
    }

    user.otp = null;
    user.otpExpiry = null;

    const otpExpiry = Date.now() + 60000;
    const otp = uuidv4().slice(0, 6);

    user.otp = otp;
    user.otpExpiry = otpExpiry;

    const resendOTPHandler = await sendEmailOTP(body.email, otp);

    await user.save();
    successRes(200, true, `${resendOTPHandler}`, res);
  } catch (error) {
    next(error.message);
  }
};

const verifyOTP = async (req, res, next) => {
  let body = req.body;
  try {
    if (!body.otp || !body.email) {
      throw new Error("email and otp is required");
    }

    const user = await User.findOne({ email: body.email });
    if (!user) {
      throw new Error("user not found");
    }
    if (user.otpExpiry < Date.now()) {
      throw new Error("OTP has Expired!");
    }

    if (user.otp != body.otp) {
      throw new Error("Invalid OTP");
    }

    if (user.otp === body.otp) {
      user.otp = null;
      user.otpExpiry = null;
      user.isEmailVerified = true;
    }

    await user.save();
    successRes(200, true, `Email Verified Successfully!`, res);
  } catch (error) {
    next(error.message);
  }
};

const forgotpassword = async (req, res, next) => {
  try {
    const body = req.body;
    if (!body.email) {
      throw new Error("Email is required");
    }
    const user = await User.findOne({ email: body.email });
    if (!user) {
      throw new Error("user not found");
    }

    const otpExpiry = Date.now() + 120000;
    const otp = uuidv4().slice(0, 6);

    user.otp = otp;
    user.otpExpiry = otpExpiry;

    const forgotPasswordHandler = await sendEmailOTP(body.email, otp);
    await user.save();

    successRes(200, true, `${forgotPasswordHandler}`, res);
  } catch (error) {
    next(error.message);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const body = req.body;
    if (!body.otp || !body.newpass) {
      throw new Error(" otp and newPassword are required");
    }
    const user = await User.findOne({ otp: body.otp });
    if (!user) {
      throw new Error("Invalid OTP");
    }
    if (!user.otpExpiry) {
      throw new Error("Please request a new OTP");
    }
    if (user.otpExpiry < Date.now()) {
      throw new Error("OTP has Expired!");
    }
    if (user.otp != body.otp) {
      throw new Error("Invalid OTP");
    }
    const hashedPassword = await bcrypt.hash(body.newpass, 12);
    user.password = hashedPassword;
    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    successRes(200, true, "Password Reset Successfully!", res);
  } catch (error) {
    next(error.message);
  }
};

export { verifyOTP, resendOTP, forgotpassword, resetPassword };
