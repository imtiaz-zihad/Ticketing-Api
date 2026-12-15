import { hash, verify } from "argon2";

// argon2id with the library's safe defaults. The salt is generated and stored inside the hash string.
export function hashPassword(plain: string): Promise<string> {
  return hash(plain);
}

export function verifyPassword(passwordHash: string, plain: string): Promise<boolean> {
  return verify(passwordHash, plain);
}