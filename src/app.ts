import express from "express";
import { pinoHttp } from "pino-http";
import { errorHandler, notFoundHandler } from "./shared/middleware/errorHandler";
import healthRouter from "./modules/health/health.routes";
import { logger } from "./config/logger";

export const app = express();

app.disable("x-powered-by");

// Order matters: logger first (so every request is logged), then body parser,
// then routes, then 404, and the error handler must always be last.
app.use(pinoHttp({ logger }));
app.use(express.json({ limit: "1mb" }));

app.use("/health", healthRouter);

app.use(notFoundHandler);
app.use(errorHandler);