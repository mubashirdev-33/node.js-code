import mongoose from "mongoose";
import { errRes } from "../utils/response.js";
const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("db is connected");
  } catch (error) {
   errRes(400, false, error.message, res)
  }
};

export default connectToDB;
