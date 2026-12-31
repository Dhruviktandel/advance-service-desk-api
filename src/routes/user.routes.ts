import { Router } from "express";
import {
  getMyProfile,
  getUserById,
  updateMyProfile,
  updateUserRole,
} from "../controllers/user.controller";
import { authenticate } from "../middleware/auth";
import { requireAdmin } from "../middleware/authorize";

const router = Router();

router.get("/me", authenticate, getMyProfile);
router.put("/me", authenticate, updateMyProfile);

router.get("/:id", authenticate, requireAdmin, getUserById);
router.patch("/:id/role", authenticate, requireAdmin, updateUserRole);

export default router;
