import { z } from "zod";

export const updateProfileSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters long").optional(),
    phone: z.string().trim().min(1, "Phone cannot be empty").nullable().optional(),
  })
  .refine((profile) => profile.name !== undefined || profile.phone !== undefined, {
    message: "Provide a name or phone number to update",
  });

export const updateUserRoleSchema = z.object({
  role: z.enum(["customer", "agent", "admin"]),
});

export const userIdParamsSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid user ID"),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
export type UserIdParams = z.infer<typeof userIdParamsSchema>;
