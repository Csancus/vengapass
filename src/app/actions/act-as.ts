"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACT_AS_COOKIE, getUser } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { vendors } from "@/lib/data/catalog";

const opts = { path: "/", httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", maxAge: 4 * 60 * 60 };

/** Admin › Negocios › "Ver su panel": open the partner panel as that business (admins only). */
export async function startActingAs(slug: string, next = "/panel") {
  const u = await getUser();
  // u.impersonating: already in a partner panel (switching business); otherwise the real role must be admin.
  if (!u || (u.role !== "admin" && !u.impersonating)) throw new Error("forbidden");
  const v = vendors.find((x) => x.slug === slug);
  if (!v) throw new Error("not found");
  (await cookies()).set(ACT_AS_COOKIE, v.slug, opts);
  await logActivity({ email: u.impersonating ?? u.email, name: u.name, role: "admin" }, "admin.ver_panel", `Panel de ${v.name} (${v.slug})`);
  redirect(/^\/panel(\/[a-z0-9/?=&-]*)?$/i.test(next) ? next : "/panel");
}

/** Back to the admin. */
export async function stopActingAs() {
  (await cookies()).delete(ACT_AS_COOKIE);
  redirect("/admin/negocios");
}
