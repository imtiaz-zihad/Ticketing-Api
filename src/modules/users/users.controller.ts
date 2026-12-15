import type { Request, Response } from "express";
import { AppError } from "../../shared/errors/app-error";
import type { UpdateRoleInput } from "./users.schema";
import * as usersService from "./users.service";

export async function getMe(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, "UNAUTHORIZED", "Authentication required");
  }
  const user = await usersService.getUserProfile(req.user.id);
  res.json({ user });
}

export async function updateUserRole(req: Request<{ id: string }>, res: Response): Promise<void> {
  const { role } = req.body as UpdateRoleInput;
  const user = await usersService.changeUserRole(req.params.id, role);
  res.json({ user });
}