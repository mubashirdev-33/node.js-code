import express from "express";
// import morgan from "morgan";
import dotenv, { config } from "dotenv";
import User from "./model/userShcema.js";
import mongoose from "mongoose";

dotenv.config();

const app = express();
app.use(express.json());
// app.use(morgan('tiny'))

// app.use((req,res,next)=>{
//   console.log("1st middleware");
//   next()
// })

let users = [
  {
    username: "wajid",
    email: "wajid@gmail.com",
  },
  {
    username: "ahad",
    email: "ahad@gmail.com",
  },
];

const connactToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("database is connected");
  } catch (error) {
    console.log(error);
  }
};

// let port = 5500;

// USER CREATE
app.post("/users", async (req, res) => {
  // let userData = req.body;

  // if (userData) {
  //   users.push(userData);
  // }
  // if (!userData) {
  //   return res.status(404).json({
  //     status: false,
  //     message: "404 not found",
  //   });
  // }

  // res.status(200).json({
  //   status: true,
  //   message: "user added",
  //   data : users
  // });

  try {
    const { userData } = req.body;

    let user = new User(userData);

    if (user) {
      await user.save();
    }
    res.status(200).json({
      status: true,
      message:"User Added"
    })

  } catch (error) {
    res.status(400).json({
      status: false,
      message : error.message
    })
  }
});

// READ USER
app.get("/users", (req, res) => {
  res.status(200).json({
    status: true,
    data: users,
  });
});

// GET SINGAL USER
app.get("/users/:username", (req, res) => {
  const { username } = req.params;

  let findUser = users.find((user) => {
    if (user.username.toLowerCase() == username.toLowerCase()) {
      return user;
    }
  });

  if (!findUser) {
    return res.status(404).json({
      status: false,
      message: "User not found",
    });
  }

  res.status(200).json({
    status: true,
    message: "singal user data",
    data: findUser,
  });
});

// PUT

app.put("/users/:username", (req, res) => {
  const { username } = req.params;
  const reqbody = req.body;

  let updateUser = null;

  users = users.map((user) => {
    if (user.username.toLowerCase() === username.toLowerCase()) {
      user = { ...user, ...reqbody };
      updateUser = user;
    }

    return user;
  });

  if (!updateUser) {
    return res.status(404).json({
      status: false,
      message: "User not found",
    });
  }

  res.status(200).json({
    status: true,
    message: "Updated user successfully!",
    data: updateUser,
  });
});

app.delete("/users/:username", (req, res) => {
  let { username } = req.params;
  users = users.filter((user) => user.username != username);
  res.status(200).json({
    status: true,
    message: "user deleted!",
    data: users,
  });
});

app.listen(process.env.PORT, () => {
  console.log("server is listining");
  connactToDB();
});
