import { z } from "zod";

export const userIdParamsSchema = z.object({
  id: z.uuid(),
});

export const updateRoleBodySchema = z.object({
  role: z.enum(["ADMIN", "ORGANIZER", "ATTENDEE"]),
});

export type UpdateRoleInput = z.infer<typeof updateRoleBodySchema>;