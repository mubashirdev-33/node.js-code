import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

import userRoute from "./routes/userRoute.js";
import authRoute from "./routes/authRoute.js";
import { errorMiddleware } from "./middleware/middlerware.js";

const app = express();
// const port = process.env.PORT || 3000;

app.get("/",(req,res)=>{
res.status(200).send("hi users")
})

app.use(express.json());
app.use(cors());

app.use("/api/users", userRoute);
app.use("/api/auth", authRoute);

// app.listen(port,()=>{
//     console.log("server is listen");
    
// })

app.use(errorMiddleware);

            
export default app
