"use server";

import { revalidatePath } from "next/cache";
import { getUser } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { vendors } from "@/lib/data/catalog";
import { users } from "@/lib/data/ops";
import { hashText } from "@/lib/partners/contract";
import { get, insert, update, type PartnerApplication } from "@/lib/partners/store";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { CategorySlug } from "@/lib/types";

// Admin › Solicitudes › "Socio de la web anterior": takes the record of a partner who signed on the old
// WordPress (Fluent Forms 5 contract), stores it as a signed application linked to the business that was
// already imported, and creates / links the owner's login (role colaborador, no password: they use the
// email link once and choose one in Panel › Contraseña). Passwords cannot be carried over from WordPress.

export type ImportState = { status: "idle" | "ok" | "error"; message?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SECTORS = new Set(["restaurantes", "bebidas", "dulces", "experiencias", "bienestar", "fiesta"]);
const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function importWpPartner(_prev: ImportState, fd: FormData): Promise<ImportState> {
  const me = await getUser();
  if (!me || me.role !== "admin") return { status: "error", message: "Solo administradores." };
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(String(fd.get("json") ?? ""));
  } catch {
    return { status: "error", message: "El texto no es un JSON válido." };
  }
  const c = (raw.contract ?? {}) as Record<string, unknown>;
  const email = str(raw.email, 200).toLowerCase();
  const vendorSlug = str(raw.vendorSlug, 120);
  const id = str(raw.id, 60);
  const text = typeof c.text === "string" ? c.text.slice(0, 200_000) : "";
  const signedAt = str(c.signedAt, 40);
  if (!/^app-wp-[a-z0-9-]+$/.test(id)) return { status: "error", message: "Falta el id (app-wp-…)." };
  if (!EMAIL.test(email)) return { status: "error", message: "Email no válido." };
  const vendor = vendors.find((v) => v.slug === vendorSlug);
  if (!vendor) return { status: "error", message: `No existe el negocio «${vendorSlug}» en la web nueva.` };
  if (text.length < 1000 || Number.isNaN(Date.parse(signedAt))) return { status: "error", message: "Falta el texto del contrato o la fecha de firma." };
  const commission = Number(raw.commission);

  const app: PartnerApplication = {
    id,
    createdAt: str(raw.createdAt, 40) || signedAt,
    status: "firmada",
    firstName: str(raw.firstName, 80),
    lastName: str(raw.lastName, 120),
    company: str(raw.company, 160) || vendor.name,
    email,
    phone: str(raw.phone, 40),
    sector: (SECTORS.has(str(raw.sector)) ? str(raw.sector) : vendor.category) as CategorySlug,
    address: str(raw.address, 200) || undefined,
    city: str(raw.city, 80),
    state: str(raw.state, 80) || undefined,
    zip: str(raw.zip, 20) || undefined,
    country: str(raw.country, 60) || undefined,
    web: /^https?:\/\//.test(str(raw.web)) ? str(raw.web) : undefined,
    description: str(raw.description, 2000),
    lang: "es",
    approvedAt: signedAt,
    vendorSlug,
    commission: Number.isFinite(commission) && commission >= 0 && commission <= 100 ? commission : undefined,
    contract: {
      version: str(c.version, 40) || "wordpress",
      textHash: hashText(text), // recomputed here: the fingerprint of the text exactly as stored
      text,
      legalName: str(c.legalName, 200),
      taxId: str(c.taxId, 30),
      fiscalAddress: str(c.fiscalAddress, 300),
      iban: str(c.iban, 40),
      signerName: str(c.signerName, 160),
      signerId: str(c.signerId, 30),
      signature: "",
      consent: str(c.consent, 1000) || undefined,
      source: "wordpress",
      ip: str(c.ip, 60),
      userAgent: str(c.userAgent, 300),
      signedAt: new Date(signedAt).toISOString(),
    },
  };
  if (await get("application", id)) await update("application", id, app);
  else await insert("application", app);

  // Owner login: create (confirmed, no password) or reuse, then link to the business as colaborador.
  const name = `${app.firstName} ${app.lastName}`.trim() || app.company;
  let account = "cuenta de demostración";
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const db = createAdminClient();
    const { data: v } = await db.from("vendors").select("id").eq("slug", vendorSlug).single();
    if (!v) return { status: "error", message: "El negocio no está en la base de datos." };
    const { data: created } = await db.auth.admin.createUser({ email, email_confirm: true, user_metadata: { name } });
    let uid = created?.user?.id;
    if (!uid) {
      const { data: all } = await db.auth.admin.listUsers({ perPage: 1000 });
      uid = all?.users.find((u) => u.email?.toLowerCase() === email)?.id;
    }
    if (!uid) return { status: "error", message: "Contrato guardado, pero no se pudo crear la cuenta de acceso." };
    const { error } = await db.from("profiles").upsert({ id: uid, name, role: "colaborador", vendor_id: v.id, city: app.city || null });
    if (error) return { status: "error", message: "Contrato guardado, pero no se pudo vincular la cuenta al negocio." };
    account = created?.user ? "cuenta creada" : "cuenta existente vinculada";
  } else if (!users.some((u) => u.email === email)) {
    users.push({ id: `u-${id}`, name, email, role: "colaborador", vendor: vendorSlug, createdAt: app.createdAt.slice(0, 10), city: app.city });
  }
  await logActivity(me, "solicitud.importar_wp", `Socio ${app.company} (${id})`, { email, negocio: vendorSlug, cuenta: account });
  revalidatePath("/admin/solicitudes");
  revalidatePath("/admin/usuarios");
  return { status: "ok", message: `${app.company}: contrato importado y ${account} (${email}, colaborador de ${vendor.name}).` };
}
