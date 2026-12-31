import { prisma } from "../config/prisma";
import { AppError } from "../utils/AppError";
import { toSafeUser, type SafeUser } from "../utils/user.utils";
import type {
  UpdateProfileInput,
  UpdateUserRoleInput,
} from "../validators/user.validation";

export const getMyProfile = async (userId: string): Promise<SafeUser> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return toSafeUser(user);
};

export const updateMyProfile = async (
  userId: string,
  input: UpdateProfileInput,
): Promise<SafeUser> => {
  const existingUser = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!existingUser) {
    throw new AppError("User not found", 404);
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      name: input.name,
      phone: input.phone,
    },
  });

  return toSafeUser(user);
};

export const getUserById = async (userId: string): Promise<SafeUser> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return toSafeUser(user);
};

export const updateUserRole = async (
  userId: string,
  input: UpdateUserRoleInput,
): Promise<SafeUser> => {
  const existingUser = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!existingUser) {
    throw new AppError("User not found", 404);
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: { role: input.role },
  });

  return toSafeUser(user);
};
