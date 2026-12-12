import express from 'express'
import { signupController } from '../controller/signupController.js'
import { deleteUser, getAllUsers,getSingleUser, loginUser, updateUser  } from '../controller/userController.js'

const authRoute = express.Router()

authRoute.post("/signup", signupController)
authRoute.get("/users", getAllUsers)
authRoute.get("/users/:username", getSingleUser)
authRoute.put("/users/:username", updateUser);
authRoute.delete("/users/:username", deleteUser);
authRoute.post("/login", loginUser);
export default authRoute