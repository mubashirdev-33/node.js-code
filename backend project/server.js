import dotenv from "dotenv";
dotenv.config();
import app  from './src/index.js'
import connectDB  from "./src/db/connectDB.js";


await connectDB();


export default app;
