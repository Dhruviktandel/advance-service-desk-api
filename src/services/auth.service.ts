import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt, { type SignOptions } from "jsonwebtoken";
import { prisma } from "../config/prisma";
import { env } from "../config/env";
import { AppError } from "../utils/AppError";
import { toSafeUser } from "../utils/user.utils";
import { LoginInput, RegisterInput } from "../validators/auth.validation";

export const registerUser = async (input: RegisterInput) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (existingUser) {
    throw new AppError("An account with this email already exists", 409);
  }

  const passwordHash = await bcrypt.hash(input.password, 10);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
    },
  });

  return toSafeUser(user);
};

export const loginUser = async (input: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const passwordIsValid = await bcrypt.compare(input.password, user.passwordHash);

  if (!passwordIsValid) {
    throw new AppError("Invalid email or password", 401);
  }

  const tokenId = randomUUID();
  const token = jwt.sign(
    { role: user.role },
    env.JWT_SECRET,
    {
      subject: user.id,
      jwtid: tokenId,
      expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
    },
  );

  return {
    user: toSafeUser(user),
    token,
  };
};

export const revokeToken = async (tokenId: string): Promise<void> => {
  await prisma.revokedToken.create({
    data: { tokenId },
  });
};
