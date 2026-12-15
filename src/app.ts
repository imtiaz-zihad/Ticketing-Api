import express from "express";
import { pinoHttp } from "pino-http";
import { errorHandler, notFoundHandler } from "./shared/middleware/errorHandler";
import { logger } from "./config/logger";
import { authRouter } from "./modules/auth/auth.routes";
import { usersRouter } from "./modules/users/users.routes";
import { healthRouter } from "./modules/health/health.routes";

export const app = express();

app.disable("x-powered-by");

app.use(pinoHttp({ logger }));
app.use(express.json({ limit: "1mb" }));

app.use("/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);

app.use(notFoundHandler);
app.use(errorHandler);