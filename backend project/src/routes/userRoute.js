import express from "express";
import {
  // getAllUsers,
  // getSingleUser,
  signup,
  updateUser,
  deleteUser,
  loginUser,
  getMyProfile,
} from "../controllers/usercontroller.js";
import { authunticateUser } from "../middleware/middlerware.js";

const userRoute = express.Router();

userRoute.post("/signup", signup);

userRoute.get("/profile",authunticateUser, getMyProfile);

// userRoute.get("/users", getAllUsers);
// userRoute.get("/users/:username", getSingleUser); 

userRoute.put("/users/:username",authunticateUser, updateUser);

userRoute.delete("/users/:username", deleteUser);
userRoute.post("/login", loginUser);

export default userRoute;
