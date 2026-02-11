import { Router } from "express";
import {
  signup,
  login,
  signupValidation,
  loginValidation,
  forgotPassword,
  resetPassword,
  forgotPasswordValidation,
  resetPasswordValidation,
} from "../controllers/auth.controller";

const router = Router();

router.post("/signup", signupValidation, signup);
router.post("/login", loginValidation, login);
router.post("/forgot-password", forgotPasswordValidation, forgotPassword);
router.post("/reset-password", resetPasswordValidation, resetPassword);

export default router;
