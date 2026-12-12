import User from "../model/userSchema.js";
import bcrypt from "bcryptjs";
import { v4 as uuidv4, v7 as uuidv7 } from "uuid";
import { successRes,errRes } from "../utils/response.js";
import { sendEmailOTP } from "../service/sendEmail.js";
import jwt from "jsonwebtoken";

 const signup = async (req, res, next) => {
  let body = req.body;

  let query = {
    $or: [{ email: body.email }, { username: body.username }],
  };

  try {
    if (!body.email || !body.password || !body.username) {
      throw new Error("all fileds are required");
    }

    const isExistUser = await User.findOne(query);
    if (isExistUser) {
        throw new Error("user already exist please try another email | username")
    }

    const userData = new User(body);
    const otpExpiry = Date.now() + 60000
    const otp = uuidv4().slice(0, 6);

    const bcryptpass = await bcrypt.hash(body.password, 12);
    userData.password = bcryptpass;
    userData.otp = otp;
    userData.otpExpiry=otpExpiry

    await userData.save();
    const otpsend = await sendEmailOTP(body.email, otp);
    successRes(200, true, `user signup successfully`, res);
  } catch (error) {
    next(error.message);
  }
};

// get profile

const getMyProfile = async (req, res) => {
    try {
   let  userDetails = req.body

        const user = await User.findByIdAndUpdate(req.user.id,userDetails, {
        returnDocument: "after",
        runValidators: true
    }).select("-password -otp -otpExpiry");
          

        if (!user) {
            return errRes(404, false, "User not found", res);
        }

        return successRes(
            200,
            true,
            "Profile retrieved successfully",
            res,
            user
        );

    } catch (error) {
        return errRes(401, false, error.message, res);
    }
};


// login logic

// const getAllUsers = async (req, res) => {

//     try {

//       const limit = Number(req.query.limit) || 10;
//         const page = Number(req.query.page) || 1;
//         const sort = Number(req.query.sort) || 1;

//         const allUsers = await User.find().limit(limit).skip((page - 1) * limit).sort({ username: sort });

//         return successRes(
//             200,
//             "true",
//             "All users retrieved successfully!",
//             res,
//             allUsers
//         );

//     } catch (error) {

//         return errRes(400, "false", error.message, res);

//     }
// };


// const getSingleUser = async (req, res) => {
//     try {
//         const username = req.params.username;

//         const user = await User.findOne({ username: username });

//         if (!user) {
//             return errRes(404, false, "User not found", res);
//         }

//         return successRes(200, true, "User found successfully", res, user);

//     } catch (error) {
//         return errRes(500, false, error.message, res);
//     }
// };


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
            { returnDocument: "after", runValidators: true }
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
       const {email,password} = req.body

        const user = await User.findOne({ email: email });
        if (!user) {
            return errRes(404, false, "User not found", res);
        }

        const isPasswordMatch = await bcrypt.compare(
            password,
            user.password
        );
        if (!isPasswordMatch) {
            return errRes(400, false, "Invalid password", res);
        }
        if (!user.isEmailVerified) {
            return errRes(403, false, "Please verify your email first", res);
        }
        const token = jwt.sign(
            { id: user._id , email: user.email},
            process.env.JWT_SECRET_KEY,
              { expiresIn: 60 * 60 }
        );

        return successRes(
            200,
            true,
            "Login successful",
            res,
            token
        );

    } catch (error) {
        return errRes(400, false, error.message, res);
    }
};

// ,getAllUsers,getSingleUser
export {signup,updateUser, deleteUser,getMyProfile,loginUser};
