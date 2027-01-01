import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getCategoryById,
  listCategories,
  updateCategory,
} from "../controllers/category.controller";
import { authenticate } from "../middleware/auth";
import { requireAdmin } from "../middleware/authorize";

const router = Router();

router.get("/", authenticate, listCategories);
router.get("/:id", authenticate, getCategoryById);
router.post("/", authenticate, requireAdmin, createCategory);
router.put("/:id", authenticate, requireAdmin, updateCategory);
router.delete("/:id", authenticate, requireAdmin, deleteCategory);

export default router;
