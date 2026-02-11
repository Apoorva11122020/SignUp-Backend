import { Router } from "express";
import {
  getProfile,
  updateProfile,
  updateProfileValidation,
} from "../controllers/user.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/profile", authenticate, getProfile);
router.put("/profile", authenticate, updateProfileValidation, updateProfile);

export default router;
