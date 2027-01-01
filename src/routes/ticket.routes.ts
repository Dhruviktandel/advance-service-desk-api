import { Router } from "express";
import {
  createTicket,
  assignTicket,
  deleteTicket,
  getTicketHistory,
  getTicketById,
  listTickets,
  updateTicketStatus,
  updateTicket,
} from "../controllers/ticket.controller";
import { authenticate } from "../middleware/auth";
import { requireAdmin } from "../middleware/authorize";
import { addComment, listComments } from "../controllers/comment.controller";

const router = Router();

router.post("/", authenticate, createTicket);
router.get("/", authenticate, listTickets);
router.get("/:id", authenticate, getTicketById);
router.put("/:id", authenticate, updateTicket);
router.delete("/:id", authenticate, deleteTicket);
router.patch("/:id/assign", authenticate, requireAdmin, assignTicket);
router.patch("/:id/status", authenticate, updateTicketStatus);
router.get("/:id/history", authenticate, getTicketHistory);

router.post("/:id/comments", authenticate, addComment);
router.get("/:id/comments", authenticate, listComments);

export default router;
