import mongoose from "mongoose";

const connectDB = () => {
  try {
    mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDB is connected successfully");
  } catch (error) {
    console.log(error);
  }
};

export default connectDB;