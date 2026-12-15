import { Router } from "express";
import { validate } from "../../shared/middleware/validate";
import { login, register } from "./auth.controller";
import { loginSchema, registerSchema } from "./auth.schema";

const router = Router();

router.post("/register", validate({ body: registerSchema }), register);
router.post("/login", validate({ body: loginSchema }), login);

export const authRouter = router;