import { Request, Response } from "express";
import {
  createTicket as createTicketService,
  deleteTicket as deleteTicketService,
  getTicketById as getTicketByIdService,
  listTickets as listTicketsService,
  updateTicket as updateTicketService,
} from "../services/ticket.service";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/response";
import {
  createTicketSchema,
  listTicketsQuerySchema,
  ticketIdParamsSchema,
  updateTicketSchema,
} from "../validators/ticket.validation";

export const createTicket = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const result = createTicketSchema.safeParse(req.body);
    if (!result.success) {
      throw new AppError(
        result.error.issues[0]?.message ?? "Invalid ticket data",
        400,
      );
    }

    const ticket = await createTicketService(req.user, result.data);
    sendSuccess(res, 201, "Ticket created successfully", ticket);
  },
);

export const listTickets = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const result = listTicketsQuerySchema.safeParse(req.query);
    if (!result.success) {
      throw new AppError(
        result.error.issues[0]?.message ?? "Invalid ticket filters",
        400,
      );
    }

    const resultData = await listTicketsService(req.user, result.data);
    sendSuccess(
      res,
      200,
      "Tickets retrieved successfully",
      resultData.tickets,
      {
        page: resultData.page,
        limit: resultData.limit,
        total: resultData.total,
        totalPages: resultData.totalPages,
      },
    );
  },
);

export const getTicketById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const params = ticketIdParamsSchema.safeParse(req.params);
    if (!params.success) {
      throw new AppError("Invalid ticket ID", 400);
    }

    const ticket = await getTicketByIdService(params.data.id, req.user);
    sendSuccess(res, 200, "Ticket retrieved successfully", ticket);
  },
);

export const updateTicket = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const params = ticketIdParamsSchema.safeParse(req.params);
    if (!params.success) {
      throw new AppError("Invalid ticket ID", 400);
    }

    const result = updateTicketSchema.safeParse(req.body);
    if (!result.success) {
      throw new AppError(
        result.error.issues[0]?.message ?? "Invalid ticket update",
        400,
      );
    }

    const ticket = await updateTicketService(
      params.data.id,
      req.user,
      result.data,
    );
    sendSuccess(res, 200, "Ticket updated successfully", ticket);
  },
);

export const deleteTicket = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const params = ticketIdParamsSchema.safeParse(req.params);
    if (!params.success) {
      throw new AppError("Invalid ticket ID", 400);
    }

    await deleteTicketService(params.data.id, req.user);
    sendSuccess(res, 200, "Ticket deleted successfully");
  },
);
