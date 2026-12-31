import { Router } from "express";
import {
  createTicket,
  deleteTicket,
  getTicketById,
  listTickets,
  updateTicket,
} from "../controllers/ticket.controller";
import { authenticate } from "../middleware/auth";

const router = Router();

router.post("/", authenticate, createTicket);
router.get("/", authenticate, listTickets);
router.get("/:id", authenticate, getTicketById);
router.put("/:id", authenticate, updateTicket);
router.delete("/:id", authenticate, deleteTicket);

export default router;
