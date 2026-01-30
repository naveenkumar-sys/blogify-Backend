import User from "../Model/UserModel";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header.authentication?.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ message: "Invalid token or token is missing" });
    }
    const decoded = jwt.verify(token, process.env.JWT_KEY);
    req.user = await User.findById(decoded._id).select("-password");
    if (!req.user) {
      return res.status(401).json({ message: "user not found" });
    }
    next();
  } catch (error) {
    res
      .status(503)
      .json({ message: "Invalid token or Server Error", error: error.message });
  }
};

export const adminMiddleware = async (req, res, next) => {
  try {
    const token = req.header.authentication?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "INVALID TOKEN" });
    }
    const decoded = jwt.verify(token, process.env.JWT_KEY);
    req.user = await User.findById(decoded._id).select("-password");
    if (!req.user) {
      return res.status(401).json({ message: "INVALID USER" });
    }
    if (req.user.role !== "admin") {
      return res
        .status(401)
        .json({ message: "Access Denied: Admin Access Only" });
    }
    next();
  } catch (error) {
    res
      .status(503)
      .json({ message: "Invalid token or Server Error", error: error.message });
  }
};
