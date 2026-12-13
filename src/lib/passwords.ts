import "server-only";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// Password rules shared by the contract signing, the login and "change password".
// With Supabase the password lives in Supabase Auth (hashed there). In the preview (no database)
// passwords are kept hashed in server memory, and the demo accounts accept "demo".

export const MIN_PASSWORD = 8;
export type PasswordProblem = "short" | "long" | "weak" | "mismatch";

/** At least 8 characters with a letter and a digit; both entries must match. */
export function passwordProblem(pw: string, again?: string): PasswordProblem | null {
  if (pw.length < MIN_PASSWORD) return "short";
  if (pw.length > 72) return "long"; // bcrypt limit in Supabase Auth
  if (!/\p{L}/u.test(pw) || !/\d/.test(pw)) return "weak";
  if (again !== undefined && pw !== again) return "mismatch";
  return null;
}

const g = globalThis as unknown as { __vpPw?: Map<string, string> };
const store = () => (g.__vpPw ??= new Map());

export function setPreviewPassword(email: string, pw: string) {
  const salt = randomBytes(16).toString("hex");
  store().set(email.trim().toLowerCase(), `${salt}:${scryptSync(pw, salt, 32).toString("hex")}`);
}

/** Preview login check. Accounts without a chosen password accept the demo password "demo". */
export function checkPreviewPassword(email: string, pw: string): boolean {
  const rec = store().get(email.trim().toLowerCase());
  if (!rec) return pw === "demo";
  const [salt, hash] = rec.split(":");
  const a = Buffer.from(hash, "hex");
  const b = scryptSync(pw, salt, 32);
  return a.length === b.length && timingSafeEqual(a, b);
}
