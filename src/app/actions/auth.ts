"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, homeFor } from "@/lib/auth";
import { users } from "@/lib/data/ops";

const opts = { path: "/", sameSite: "lax" as const, maxAge: 60 * 60 * 24 * 7 };

async function startSession(userId: string, next?: string) {
  const user = users.find((u) => u.id === userId);
  if (!user) return;
  const jar = await cookies();
  jar.set(SESSION_COOKIE, user.id, { ...opts, httpOnly: true, secure: process.env.NODE_ENV === "production" });
  jar.set("vp_who", JSON.stringify({ name: user.name, home: homeFor(user.role) }), opts);
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : null;
  redirect(safeNext ?? homeFor(user.role));
}

export async function demoLogin(formData: FormData) {
  await startSession(String(formData.get("userId")), String(formData.get("next") ?? ""));
}

export async function login(_prev: { error?: string; email?: string } | null, formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const user = users.find((u) => u.email === email);
  if (!user || password !== "demo") return { error: "Email o contraseña incorrectos. En la demo, la contraseña es «demo».", email };
  await startSession(user.id, String(formData.get("next") ?? ""));
  return null;
}

export async function logout() {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  jar.delete("vp_who");
  redirect("/");
}
