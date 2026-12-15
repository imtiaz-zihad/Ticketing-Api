import { Router } from "express";
import { authenticate } from "../../shared/middleware/authenticate";
import { authorize } from "../../shared/middleware/authorize";
import { validate } from "../../shared/middleware/validate";
import { getMe, updateUserRole } from "./users.controller";
import { updateRoleBodySchema, userIdParamsSchema } from "./users.schema";

const router = Router();

router.get("/me", authenticate, getMe);

router.patch(
  "/:id/role",
  authenticate,
  authorize("ADMIN"),
  validate({ params: userIdParamsSchema, body: updateRoleBodySchema }),
  updateUserRole,
);

export const usersRouter = router;