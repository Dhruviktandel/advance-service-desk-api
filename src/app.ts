import express, { Application, Request, Response } from "express";
import { requestLogger } from "./middleware/requestLogger";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import { sendSuccess } from "./utils/response";
import ticketRoutes from "./routes/ticket.routes";
import commentRoutes from "./routes/comment.routes";
import categoryRoutes from "./routes/category.routes";
import agentRoutes from "./routes/agent.routes";

const app: Application = express();

// 1. Parse incoming JSON bodies & log every request
app.use(express.json());
app.use(requestLogger);

// 2. Root check route
app.get("/", (_req: Request, res: Response) => {
  sendSuccess(res, 200, "Service Desk Management System API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/agents", agentRoutes);

// 3. Catch unknown routes (404) & handle all errors centrally (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
