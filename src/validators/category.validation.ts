import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID");

export const createCategorySchema = z.object({
  name: z.string().trim().min(1, "Category name is required"),
});

export const updateCategorySchema = z
  .object({
    name: z.string().trim().min(1, "Category name cannot be empty").optional(),
  })
  .refine((category) => category.name !== undefined, {
    message: "Provide a category name to update",
  });

export const categoryIdParamsSchema = z.object({
  id: objectIdSchema,
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
