import { Request, Response } from "express";
import {
  addComment as addCommentService,
  listComments as listCommentsService,
  updateComment as updateCommentService,
  deleteComment as deleteCommentService,
} from "../services/comment.service";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/response";
import {
  commentIdParamsSchema,
  createCommentSchema,
  updateCommentSchema,
} from "../validators/comment.validation";

export const addComment = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const params = commentIdParamsSchema.safeParse(req.params);
    if (!params.success) {
      throw new AppError("Invalid ticket ID", 400);
    }

    const result = createCommentSchema.safeParse(req.body);
    if (!result.success) {
      throw new AppError(
        result.error.issues[0]?.message ?? "Invalid comment data",
        400,
      );
    }

    const comment = await addCommentService(
      params.data.id,
      req.user,
      result.data,
    );
    sendSuccess(res, 201, "Comment added successfully", comment);
  },
);

export const listComments = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const params = commentIdParamsSchema.safeParse(req.params);
    if (!params.success) {
      throw new AppError("Invalid ticket ID", 400);
    }

    const comments = await listCommentsService(params.data.id, req.user);
    sendSuccess(res, 200, "Comments retrieved successfully", comments);
  },
);

export const updateComment = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const params = commentIdParamsSchema.safeParse(req.params);
    if (!params.success) {
      throw new AppError("Invalid comment ID", 400);
    }

    const result = updateCommentSchema.safeParse(req.body);
    if (!result.success) {
      throw new AppError(
        result.error.issues[0]?.message ?? "Invalid comment data",
        400,
      );
    }

    const comment = await updateCommentService(
      params.data.id,
      req.user,
      result.data,
    );
    sendSuccess(res, 200, "Comment updated successfully", comment);
  },
);

export const deleteComment = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const params = commentIdParamsSchema.safeParse(req.params);
    if (!params.success) {
      throw new AppError("Invalid comment ID", 400);
    }

    await deleteCommentService(params.data.id, req.user);
    sendSuccess(res, 200, "Comment deleted successfully");
  },
);
