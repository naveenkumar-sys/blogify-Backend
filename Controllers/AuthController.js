import User from "../Model/UserModel.js";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendMail from "../Utils/mailer.js";

dotenv.config();

//Register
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
    res.status(201).json({ message: "The user Register is successfully" });
  } catch (error) {
    console.log(error);
    res.status(503).json({ message: "unable to register" });
  }
};

//Login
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
      role: findUser.role,
    });
  } catch (error) {
    res.status(503).json({
      message: "Cannot login the user,error in login the user",
    });
  }
};

//Forgot_password
export const forgot_password = async (req, res) => {
  try {
    const { email } = req.body; // email

    const findUser = await User.findOne({ email }); // find user
    if (!findUser) {
      return res.status(403).json({ message: "Cannot find the user" });
    }

    // create token
    const token = jwt.sign({ _id: findUser._id }, process.env.JWT_KEY, {
      // token
      expiresIn: "10m",
    });

    // send mail
    await sendMail(
      findUser.email,
      "Password Reset Link",
      `You are receiving this email because you requested a password reset. 
      Click the link below to reset your password: http://localhost:5173/reset-password/${findUser._id}/${token} 
      This link will expire in 10 minutes.`,
    ); // send mail

    res.status(200).json({ message: "Email sent successfully" }); // response
  } catch (error) {
    console.error(error);
    res.status(503).json({
      message: "error sending mail",
      error: error.message, // error message
    });
  }
};

//Reset password
export const reset_password = async (req, res) => {
  try {
    const { id, token } = req.params; // id and token from url
    const { password } = req.body; // new password from body
    const findUser = await User.findById(id); // find user
    if (!findUser) {
      return res.status(403).json({ message: "Cannot find the user" });
    }
    //verify token
    const decoded = jwt.verify(token, process.env.JWT_KEY); // verify token
    if (!decoded._id) {
      return res.status(403).json({ message: "Invalid token" });
    }
    const hashPassword = await bcrypt.hash(password, 10); // hash new password and update
    const updateUser = await User.findByIdAndUpdate(
      id,
      { password: hashPassword },
      { new: true },
    ); //update by finding id and update password and return updated user
    res
      .status(200)
      .json({ message: "Password reset successfully", data: updateUser });
  } catch (error) {
    console.log(error);
    res
      .status(503)
      .json({ message: "unable to reset password", error: error.message });
  }
};
