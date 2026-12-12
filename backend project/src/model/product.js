import mongoose from "mongoose";

const Product = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    discription: { type: String, required: true },
    
  }
  
);

const product = mongoose.model("product", Product);
export default product;
