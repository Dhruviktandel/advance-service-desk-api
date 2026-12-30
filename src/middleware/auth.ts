import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";
import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";

export const authenticate = asyncHandler(async (req, _res, next) => {
  const authorization = req.get("authorization");

  if (!authorization?.startsWith("Bearer ")) {
    throw new AppError("Authentication token is required", 401);
  }

  const token = authorization.slice("Bearer ".length);
  let payload: string | JwtPayload;

  try {
    payload = jwt.verify(token, env.JWT_SECRET);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  if (
    typeof payload === "string" ||
    typeof payload.sub !== "string" ||
    typeof payload.jti !== "string"
  ) {
    throw new AppError("Invalid or expired token", 401);
  }

  const revokedToken = await prisma.revokedToken.findUnique({
    where: { tokenId: payload.jti },
    select: { id: true },
  });

  if (revokedToken) {
    throw new AppError("Token has been revoked", 401);
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    select: { id: true, role: true },
  });

  if (!user) {
    throw new AppError("User account not found", 401);
  }

  req.user = {
    id: user.id,
    role: user.role,
    tokenId: payload.jti,
  };
  next();
});
