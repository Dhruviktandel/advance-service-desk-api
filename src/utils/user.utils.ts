import { User } from "@prisma/client";

export type SafeUser = Omit<User, "passwordHash">;

export const toSafeUser = (user: User): SafeUser => {
  const { passwordHash: _passwordHash, ...safeUser } = user;
  return safeUser;
};
