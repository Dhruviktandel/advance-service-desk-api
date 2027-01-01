import { Router } from "express";
import {
  createTicket,
  deleteTicket,
  getTicketById,
  listTickets,
  updateTicket,
} from "../controllers/ticket.controller";
import { authenticate } from "../middleware/auth";
import { addComment, listComments } from "../controllers/comment.controller";

const router = Router();

router.post("/", authenticate, createTicket);
router.get("/", authenticate, listTickets);
router.get("/:id", authenticate, getTicketById);
router.put("/:id", authenticate, updateTicket);
router.delete("/:id", authenticate, deleteTicket);

router.post("/:id/comments", authenticate, addComment);
router.get("/:id/comments", authenticate, listComments);

export default router;
