import { Router } from "express";
import { listAssignedTickets } from "../controllers/ticket.controller";
import { authenticate } from "../middleware/auth";

const router = Router();

router.get("/me/tickets", authenticate, listAssignedTickets);

export default router;
