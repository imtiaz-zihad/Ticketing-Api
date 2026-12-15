import type { User } from "../../generated/prisma/client";
import { AppError } from "../../shared/errors/app-error";
import { signAccessToken } from "../../shared/utils/jwt";
import { hashPassword, verifyPassword } from "../../shared/utils/password";
import { createUser, findUserForAuth, toPublicUser, type PublicUser } from "../users/users.service";
import type { LoginInput, RegisterInput } from "./auth.schema";

export type AuthResult = { user: PublicUser; accessToken: string };

// Verified against when the email does not exist, so a login takes about the same
// time whether or not the account exists (prevents email enumeration by timing).
const dummyHash = hashPassword("dummy-password-for-timing");

function buildAuthResult(user: User): AuthResult {
  return {
    user: toPublicUser(user),
    accessToken: signAccessToken({ sub: user.id, role: user.role }),
  };
}

export async function register(input: RegisterInput): Promise<AuthResult> {
  const passwordHash = await hashPassword(input.password);
  const user = await createUser({ email: input.email, passwordHash, name: input.name });
  return buildAuthResult(user);
}

export async function login(input: LoginInput): Promise<AuthResult> {
  const user = await findUserForAuth(input.email);
  const isValid = await verifyPassword(user ? user.passwordHash : await dummyHash, input.password);

  // Same message for "no such email" and "wrong password" on purpose.
  if (!user || !isValid) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");
  }
  return buildAuthResult(user);
}