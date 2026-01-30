import User from "../Model/UserModel.js";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

dotenv.config();

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const findUser = await User.findOne({ email });
    if (findUser) {
      return res.status(400).json({ message: "The user is already present" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const createUser = new User({ name, email, password: hashPassword });
    await createUser.save();
    res.status(201).json({ message: "the user is Register is successfully" });
  } catch (error) {
    console.log(error);
    res.status(503).json({ message: "unable to register" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const findUser = await User.findOne({ email });
    if (!findUser) {
      return res.status(403).json({ message: "Cannot find the user" });
    }
    const passwordMatch = await bcrypt.compare(password, findUser.password);
    if (!passwordMatch) {
      return res.status(403).json({ message: "Invalid password" });
    }
    //Jwt method -sign
    const newToken = jwt.sign({ _id: findUser._id }, process.env.JWT_KEY);
    findUser.token = newToken;
    await findUser.save();
    res.status(200).json({
      message: "The user logged in successfully",
      token: newToken,
      role: User.role,
    });
  } catch (error) {
    res.status(503).json({
      message: "Cannot login the user,error in login the user",
    });
  }
};
