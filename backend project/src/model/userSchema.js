import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    
    username: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    otp: String,
    otpExpiry: {
      type: Date,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    age: Number,
  },
  { timestamps: true },
);

const user = mongoose.model("users", userSchema);
export default user;
