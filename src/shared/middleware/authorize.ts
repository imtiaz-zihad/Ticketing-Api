import type { RequestHandler } from "express";
import type { Role } from "../../generated/prisma/client";
import { AppError } from "../errors/app-error";

// AuthZ: "are you allowed?" Must run after `authenticate`.
export function authorize(...allowedRoles: Role[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.user) {
      throw new AppError(401, "UNAUTHORIZED", "Authentication required");
    }
    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError(403, "FORBIDDEN", "You do not have permission to perform this action");
    }
    next();
  };
}