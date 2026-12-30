import { Request, Response } from "express";
import { loginUser, registerUser, revokeToken } from "../services/auth.service";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/response";
import { loginSchema, registerSchema } from "../validators/auth.validation";

export const register = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const result = registerSchema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid registration data";
      throw new AppError(message, 400);
    }

    const user = await registerUser(result.data);
    sendSuccess(res, 201, "User registered successfully", user);
  },
);

export const login = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid login data";
      throw new AppError(message, 400);
    }

    const authResult = await loginUser(result.data);
    sendSuccess(res, 200, "Login successful", authResult);
  },
);

export const logout = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    await revokeToken(req.user.tokenId);

    sendSuccess(res, 200, "Logged out. Remove the token from client storage.");
  },
);
