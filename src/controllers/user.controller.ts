import { Request, Response } from "express";
import {
  getMyProfile as getMyProfileService,
  updateMyProfile as updateMyProfileService,
  getUserById as getUserByIdService,
  updateUserRole as updateUserRoleService,
} from "../services/user.service";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/response";
import {
  updateProfileSchema,
  updateUserRoleSchema,
  userIdParamsSchema,
} from "../validators/user.validation";

export const getMyProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const user = await getMyProfileService(req.user.id);
    sendSuccess(res, 200, "Profile retrieved successfully", user);
  },
);

export const updateMyProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const result = updateProfileSchema.safeParse(req.body);
    if (!result.success) {
      throw new AppError(
        result.error.issues[0]?.message ?? "Invalid profile data",
        400,
      );
    }

    const user = await updateMyProfileService(req.user.id, result.data);
    sendSuccess(res, 200, "Profile updated successfully", user);
  },
);

export const getUserById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const params = userIdParamsSchema.safeParse(req.params);
    if (!params.success) {
      throw new AppError("Invalid user ID", 400);
    }

    const user = await getUserByIdService(params.data.id);
    sendSuccess(res, 200, "User retrieved successfully", user);
  },
);

export const updateUserRole = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const params = userIdParamsSchema.safeParse(req.params);
    if (!params.success) {
      throw new AppError("Invalid user ID", 400);
    }

    const result = updateUserRoleSchema.safeParse(req.body);
    if (!result.success) {
      throw new AppError(
        result.error.issues[0]?.message ?? "Invalid role",
        400,
      );
    }

    const user = await updateUserRoleService(params.data.id, result.data);
    sendSuccess(res, 200, "User role updated successfully", user);
  },
);
