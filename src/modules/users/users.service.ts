import type { Role, User } from "../../generated/prisma/client";
import { AppError } from "../../shared/errors/app-error";
import { hasPrismaCode } from "../../shared/utils/prisma-errors";
import * as usersRepository from "./users.repository";

// What the API is allowed to show. passwordHash is never in here.
export type PublicUser = Pick<User, "id" | "email" | "name" | "role" | "createdAt">;

export function toPublicUser(user: User): PublicUser {
  return { id: user.id, email: user.email, name: user.name, role: user.role, createdAt: user.createdAt };
}

// For the auth module only: returns the full record, including passwordHash.
export function findUserForAuth(email: string): Promise<User | null> {
  return usersRepository.findUserByEmail(email);
}

export async function createUser(input: usersRepository.CreateUserData): Promise<User> {
  try {
    return await usersRepository.createUser(input);
  } catch (err) {
    // The DB unique constraint is the real guard against duplicate emails
    // (two simultaneous signups can both pass a "check first" step).
    if (hasPrismaCode(err, "P2002")) {
      throw new AppError(409, "EMAIL_TAKEN", "An account with this email already exists");
    }
    throw err;
  }
}

export async function getUserProfile(id: string): Promise<PublicUser> {
  const user = await usersRepository.findUserById(id);
  if (!user) {
    throw new AppError(404, "USER_NOT_FOUND", "User not found");
  }
  return toPublicUser(user);
}

export async function changeUserRole(id: string, role: Role): Promise<PublicUser> {
  try {
    return toPublicUser(await usersRepository.updateUserRole(id, role));
  } catch (err) {
    if (hasPrismaCode(err, "P2025")) {
      throw new AppError(404, "USER_NOT_FOUND", "User not found");
    }
    throw err;
  }
}