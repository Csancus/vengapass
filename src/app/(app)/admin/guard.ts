import "server-only";
import { requireRole } from "@/lib/auth";

export const adminOnly = (path: string) => requireRole(["admin"], path);
export const staff = (path: string) => requireRole(["admin", "editor"], path);
