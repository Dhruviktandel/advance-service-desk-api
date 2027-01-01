import { z } from "zod";

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ID");

export const createCommentSchema = z.object({
  message: z.string().trim().min(1, "Message is required"),
  isInternal: z.boolean().default(false),
});

export const updateCommentSchema = z.object({
  message: z.string().trim().min(1, "Message is required"),
});

export const commentIdParamsSchema = z.object({
  id: objectIdSchema,
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;
