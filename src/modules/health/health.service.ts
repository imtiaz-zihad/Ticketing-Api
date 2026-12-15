import { logger } from "../../config/logger";
import { pingDatabase } from "./health.repository";

export type HealthStatus = { status: "ok" | "degraded"; db: "up" | "down" };

export async function getHealthStatus(): Promise<HealthStatus> {
  try {
    await pingDatabase();
    return { status: "ok", db: "up" };
  } catch (err) {
    logger.error({ err }, "Database health check failed");
    return { status: "degraded", db: "down" };
  }
}
