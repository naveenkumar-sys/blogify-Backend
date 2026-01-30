import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./database/dbConfig.js";
import router from "./Routes/AuthRoutes.js";

//dotenv config
dotenv.config();

//app initialization
const app = express();

//default middleware
app.use(express.json());

// 3rd party middleware
app.use(cors());

//default routes
app.get("/", (req, res) => {
  res.status(200).send("Welcome to blogify Backend");
});

app.use("/api/authentication", router);

//call db
connectDB();

//port initialization
const port = process.env.PORT || 5000;

//listening thee server
app.listen(port, () => {
  console.log(`server is running ${port}`);
});
