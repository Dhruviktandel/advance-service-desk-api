import { Router } from "express";
import {
  deleteComment,
  updateComment,
} from "../controllers/comment.controller";
import { authenticate } from "../middleware/auth";

const router = Router();

router.put("/:id", authenticate, updateComment);
router.delete("/:id", authenticate, deleteComment);

export default router;
