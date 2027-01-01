import type { UserRole } from "@prisma/client";
import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";
import type {
  CreateCommentInput,
  UpdateCommentInput,
} from "../validators/comment.validation";

type CurrentUser = { id: string; role: UserRole };

const checkTicketAccess = async (ticketId: string, user: CurrentUser) => {
  const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });

  if (
    !ticket ||
    (user.role === "customer" && ticket.customerId !== user.id) ||
    (user.role === "agent" && ticket.assignedAgentId !== user.id)
  ) {
    throw new AppError("Ticket not found", 404);
  }
};

const findOwnComment = async (commentId: string, user: CurrentUser) => {
  const comment = await prisma.comment.findUnique({ where: { id: commentId } });

  if (!comment) {
    throw new AppError("Comment not found", 404);
  }

  await checkTicketAccess(comment.ticketId, user);

  if (user.role === "customer" && comment.isInternal) {
    throw new AppError("Comment not found", 404);
  }

  if (comment.userId !== user.id) {
    throw new AppError("You can only change your own comment", 403);
  }
};

export const addComment = async (
  ticketId: string,
  user: CurrentUser,
  input: CreateCommentInput,
) => {
  await checkTicketAccess(ticketId, user);

  if (user.role === "customer" && input.isInternal) {
    throw new AppError("Customers cannot add internal comments", 403);
  }

  return prisma.comment.create({
    data: {
      ticketId,
      userId: user.id,
      message: input.message,
      isInternal: input.isInternal,
    },
  });
};

export const listComments = async (ticketId: string, user: CurrentUser) => {
  await checkTicketAccess(ticketId, user);

  return prisma.comment.findMany({
    where: {
      ticketId,
      ...(user.role === "customer" ? { isInternal: false } : {}),
    },
    orderBy: { createdAt: "asc" },
  });
};

export const updateComment = async (
  commentId: string,
  user: CurrentUser,
  input: UpdateCommentInput,
) => {
  await findOwnComment(commentId, user);

  return prisma.comment.update({
    where: { id: commentId },
    data: { message: input.message },
  });
};

export const deleteComment = async (commentId: string, user: CurrentUser) => {
  await findOwnComment(commentId, user);

  await prisma.comment.delete({ where: { id: commentId } });
};
