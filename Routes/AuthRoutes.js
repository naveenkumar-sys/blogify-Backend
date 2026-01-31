import express from "express";
import {
  forgot_password,
  login,
  register,
  reset_password,
} from "../Controllers/AuthController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot_password", forgot_password);
router.post("/reset_password/:id/:token", reset_password);

export default router;
