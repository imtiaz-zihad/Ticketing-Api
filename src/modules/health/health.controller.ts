import type { Request, Response } from "express";
import { getHealthStatus } from "./health.service";

export async function getHealth(_req: Request, res: Response): Promise<void> {
  const health = await getHealthStatus();
  res.status(health.db === "up" ? 200 : 503).json(health);
}
