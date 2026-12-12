
import User from "../models/userSchema.js";
import jwt from "jsonwebtoken";
import { successRes, errRes } from "../utils/response.js";


const getAllUsers = async (req, res) => {

    try {

      const limit = Number(req.query.limit) || 10;
        const page = Number(req.query.page) || 1;
        const sort = Number(req.query.sort) || 1;

        const allUsers = await User.find().limit(limit).skip((page - 1) * limit).sort({ username: sort });

        return successRes(
            200,
            "true",
            "All users retrieved successfully!",
            res,
            allUsers
        );

    } catch (error) {

        return errRes(400, "false", error.message, res);

    }
};


const getSingleUser = async (req, res) => {
    try {
        const username = req.params.username;

        const user = await User.findOne({ username: username });

        if (!user) {
            return errRes(404, false, "User not found", res);
        }

        return successRes(200, true, "User found successfully", res, user);

    } catch (error) {
        return errRes(500, false, error.message, res);
    }
};


const updateUser = async (req, res) => {
    try {

        const token = req.headers.authorization && req.headers.authorization.split(" ")[1];

        if (!token) {
            return res.status(400).json({
                status: "false",
                message: "no token provided"
            });
        }

        var decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        console.log(decoded);

        const updateUser = await User.findByIdAndUpdate(
            decoded.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updateUser) {
            return errRes(404, false, "User not found", res);
        }

        return successRes(
            200,
            true,
            "User updated successfully!",
            res,
            updateUser
        );

    } catch (error) {
        return errRes(400, false, error.message, res);
    }
};


const deleteUser = async (req, res) => {
    try {
        const username = req.params.username;

        const user = await User.findOne({ username: username });

        if (!user) {
            return errRes(404, false, "User not found", res);
        }

        await user.deleteOne();

        return successRes(200, true, "User deleted successfully", res);

    } catch (error) {
        return errRes(500, false, error.message, res);
    }
};


const loginUser = async (req, res) => {
    try {
        const email = req.body.email;
        const password = req.body.password;

        const user = await User.findOne({ email: email });

        if (!user) {
            return errRes(404, false, "User not found", res);
        }

        if (user.password !== password) {
            return errRes(400, false, "Invalid password", res);
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET_KEY
        );

        return successRes(200, true, "Login successful", res, token);

    } catch (error) {
        return errRes(400, false, error.message, res);
    }
};

export {getAllUsers,getSingleUser,updateUser, deleteUser,loginUser};
