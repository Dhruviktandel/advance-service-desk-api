import type { Prisma, UserRole } from "@prisma/client";
import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";
import type {
  CreateTicketInput,
  AssignTicketInput,
  ListTicketsQuery,
  UpdateTicketInput,
  UpdateTicketStatusInput,
} from "../validators/ticket.validation";

type CurrentUser = {
  id: string;
  role: UserRole;
};

const getTicketForHistory = async (
  ticketId: string,
  currentUser: CurrentUser,
) => {
  const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });

  if (!ticket) {
    throw new AppError("Ticket not found", 404);
  }

  if (
    (currentUser.role === "customer" && ticket.customerId !== currentUser.id) ||
    (currentUser.role === "agent" && ticket.assignedAgentId !== currentUser.id)
  ) {
    throw new AppError("Ticket not found", 404);
  }

  return ticket;
};

export const createTicket = async (
  currentUser: CurrentUser,
  input: CreateTicketInput,
) => {
  if (currentUser.role !== "customer") {
    throw new AppError("Only customers can create tickets", 403);
  }

  const category = await prisma.category.findUnique({
    where: { id: input.categoryId },
  });

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return prisma.ticket.create({
    data: {
      subject: input.subject,
      description: input.description,
      categoryId: input.categoryId,
      priority: input.priority,
      customerId: currentUser.id,
    },
  });
};

export const listTickets = async (
  currentUser: CurrentUser,
  query: ListTicketsQuery,
) => {
  if (currentUser.role === "agent") {
    throw new AppError("Use the assigned-tickets endpoint", 403);
  }

  const where: Prisma.TicketWhereInput = {};

  if (currentUser.role === "customer") {
    where.customerId = currentUser.id;
  }

  if (query.status) where.status = query.status;
  if (query.priority) where.priority = query.priority;
  if (query.search) where.subject = { contains: query.search };

  const skip = (query.page - 1) * query.limit;

  const tickets = await prisma.ticket.findMany({
    where,
    skip,
    take: query.limit,
    orderBy: { createdAt: "desc" },
  });

  const total = await prisma.ticket.count({ where });

  return {
    tickets,
    page: query.page,
    limit: query.limit,
    total,
    totalPages: Math.ceil(total / query.limit),
  };
};

export const getTicketById = async (
  ticketId: string,
  currentUser: CurrentUser,
) => {
  if (currentUser.role === "agent") {
    throw new AppError("Use the assigned-tickets endpoint", 403);
  }

  const ticket = await prisma.ticket.findUnique({
    where: { id: ticketId },
  });

  if (!ticket) {
    throw new AppError("Ticket not found", 404);
  }

  if (currentUser.role === "customer" && ticket.customerId !== currentUser.id) {
    throw new AppError("Ticket not found", 404);
  }

  return ticket;
};

export const updateTicket = async (
  ticketId: string,
  currentUser: CurrentUser,
  input: UpdateTicketInput,
) => {
  const ticket = await getTicketById(ticketId, currentUser);

  return prisma.ticket.update({
    where: { id: ticket.id },
    data: {
      subject: input.subject,
      description: input.description,
    },
  });
};

export const deleteTicket = async (
  ticketId: string,
  currentUser: CurrentUser,
) => {
  const ticket = await getTicketById(ticketId, currentUser);

  return prisma.ticket.delete({
    where: { id: ticket.id },
  });
};

export const listAssignedTickets = async (currentUser: CurrentUser) => {
  if (currentUser.role !== "agent") {
    throw new AppError("Only agents can use this endpoint", 403);
  }

  return prisma.ticket.findMany({
    where: { assignedAgentId: currentUser.id },
    orderBy: { createdAt: "desc" },
  });
};

export const getAssignedTicket = async (
  ticketId: string,
  currentUser: CurrentUser,
) => {
  if (currentUser.role !== "agent") {
    throw new AppError("Only agents can use this endpoint", 403);
  }

  const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });

  if (!ticket || ticket.assignedAgentId !== currentUser.id) {
    throw new AppError("Ticket not found", 404);
  }

  return ticket;
};

export const updateTicketStatus = async (
  ticketId: string,
  currentUser: CurrentUser,
  input: UpdateTicketStatusInput,
) => {
  if (currentUser.role === "customer") {
    throw new AppError("Customers cannot change ticket status", 403);
  }

  const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });

  if (!ticket) {
    throw new AppError("Ticket not found", 404);
  }

  if (
    currentUser.role === "agent" &&
    ticket.assignedAgentId !== currentUser.id
  ) {
    throw new AppError("Ticket not found", 404);
  }

  if (ticket.status === input.status) {
    return ticket;
  }

  const [updatedTicket] = await prisma.$transaction([
    prisma.ticket.update({
      where: { id: ticketId },
      data: { status: input.status },
    }),
    prisma.ticketHistory.create({
      data: {
        ticketId,
        changedById: currentUser.id,
        previousStatus: ticket.status,
        newStatus: input.status,
      },
    }),
  ]);

  return updatedTicket;
};

export const getTicketHistory = async (
  ticketId: string,
  currentUser: CurrentUser,
) => {
  await getTicketForHistory(ticketId, currentUser);

  return prisma.ticketHistory.findMany({
    where: { ticketId },
    include: {
      changedBy: {
        select: { id: true, name: true, role: true },
      },
    },
    orderBy: { changedAt: "asc" },
  });
};

export const assignTicket = async (
  ticketId: string,
  currentUser: CurrentUser,
  input: AssignTicketInput,
) => {
  if (currentUser.role !== "admin") {
    throw new AppError("Admin access required", 403);
  }

  const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });

  if (!ticket) {
    throw new AppError("Ticket not found", 404);
  }

  const agent = await prisma.user.findUnique({
    where: { id: input.assignedAgentId },
    select: { id: true, role: true },
  });

  if (!agent || agent.role !== "agent") {
    throw new AppError("Agent not found", 404);
  }

  return prisma.ticket.update({
    where: { id: ticketId },
    data: { assignedAgentId: agent.id },
  });
};
