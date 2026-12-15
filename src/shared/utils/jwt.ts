import jwt from "jsonwebtoken";
import { env } from "../../config/env";
import type { Role } from "../../generated/prisma/client";

export type AccessTokenPayload = { sub: string; role: Role };

export function signAccessToken(payload: AccessTokenPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: env.JWT_EXPIRES_IN_SECONDS,
  });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });

  if (typeof decoded === "string" || typeof decoded.sub !== "string" || typeof decoded.role !== "string") {
    throw new Error("Invalid token payload");
  }
  return { sub: decoded.sub, role: decoded.role as Role };
}