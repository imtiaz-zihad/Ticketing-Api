import { prisma } from "../../config/prisma";
import type { Role } from "../../generated/prisma/client";

export type CreateUserData = {
  email: string;
  passwordHash: string;
  name?: string;
};

export function findUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export function findUserById(id: string) {
  return prisma.user.findUnique({ where: { id } });
}

export function createUser(data: CreateUserData) {
  return prisma.user.create({ data });
}

export function updateUserRole(id: string, role: Role) {
  return prisma.user.update({ where: { id }, data: { role } });
}