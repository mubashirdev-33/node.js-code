import mongoose from "mongoose"
let isConnected = false;
const connectDB= async () => {
try {
       if (isConnected) {
      console.log("DB already connected");
      return;
    }
        await mongoose.connect(process.env.MONGO_URI)
        isConnected = true;
    console.log("db is connected");
} catch (error) {
    console.log(error.message);
     
}
    
}

export default connectDB