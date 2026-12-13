"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { LANGS } from "@/lib/i18n/config";
import { logActivity } from "@/lib/activity";
import { getUser } from "@/lib/auth";
import { zones } from "@/lib/data/catalog";
import { refreshCatalog } from "@/lib/data/catalog-db";
import { notify, notifyAdmin } from "@/lib/email/notify";
import { findVendor } from "@/lib/partners/lifecycle";
import { addEmployee, removeEmployee as dropEmployee } from "@/lib/partners/team";
import { SITE } from "@/lib/queries";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Vendor } from "@/lib/types";
import type { FormState } from "./partners";

// Partner dashboard (owner only): business details, team, offer photos.

const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const s = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const recent = new Map<string, number[]>();
function limited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= max) return true;
  recent.set(key, [...hits, now]);
  return false;
}

async function owner() {
  const u = await getUser();
  if (!u || u.role !== "colaborador" || !u.vendor) return null;
  const vendor = findVendor(u.vendor);
  return vendor ? { u, vendor } : null;
}
const NOT_OWNER: FormState = { status: "error", message: "Solo el titular del negocio puede hacer este cambio." };

// ---------------------------------------------------------------- business details

/**
 * What the partner saves directly (public page data): description, address, zone, phone, web, social links,
 * hours, languages. Name, category, commission, status and legal / tax data stay with the admin: the partner
 * asks for those through requestBusinessChange (they are part of the signed contract and of the invoices).
 */
export async function saveBusiness(_p: FormState, fd: FormData): Promise<FormState> {
  const me = await owner();
  if (!me) return NOT_OWNER;
  const { u, vendor: v } = me;
  const link = (k: string) => {
    const x = s(fd, k, 200);
    return x && !/^https?:\/\//i.test(x) && /\.[a-z]{2,}/i.test(x) && !x.startsWith("@") ? `https://${x}` : x;
  };
  const f = {
    description: s(fd, "description", 2000), address: s(fd, "address", 200), zone: s(fd, "zone", 60), phone: s(fd, "phone", 40),
    web: link("web"), instagram: link("instagram"), facebook: link("facebook"), hours: s(fd, "hours", 200),
    languages: [...new Set(s(fd, "languages", 200).split(/[,;]/).map((x) => x.trim()).filter(Boolean))].slice(0, 10),
  };
  const values = { ...f, languages: f.languages.join(", ") };
  if (f.description.length < 20) return { status: "error", field: "description", message: "La descripción debe tener al menos 20 caracteres.", values };
  if (f.address.length < 5) return { status: "error", field: "address", message: "Indica la dirección del negocio.", values };
  if (!zones.some((z) => z.slug === f.zone)) return { status: "error", field: "zone", message: "Elige una zona.", values };
  if (!/^\+?[\d\s().-]{6,}$/.test(f.phone)) return { status: "error", field: "phone", message: "El teléfono no es válido.", values };
  if (f.web && !/^https?:\/\/[^\s/]+\.[^\s]{2,}$/i.test(f.web)) return { status: "error", field: "web", message: "La web debe ser un enlace (https://…).", values };
  for (const k of ["instagram", "facebook"] as const)
    if (f[k] && !/^(@?[\w.]{2,60}|https?:\/\/[^\s]+)$/i.test(f[k])) return { status: "error", field: k, message: `${k === "instagram" ? "Instagram" : "Facebook"}: pon tu usuario o el enlace a tu perfil.`, values };

  const patch: Partial<Vendor> = { ...f, web: f.web || undefined, instagram: f.instagram || undefined, facebook: f.facebook || undefined };
  const changed = (Object.keys(f) as (keyof typeof f)[]).filter((k) => JSON.stringify(v[k] ?? "") !== JSON.stringify(patch[k] ?? ""));
  if (!changed.length) return { status: "error", message: "No has cambiado nada.", values };
  if (dbMode()) {
    const { error } = await createAdminClient()
      .from("vendors")
      .update({ description: f.description, address: f.address, zone: f.zone, phone: f.phone, web: f.web || null, instagram: f.instagram || null, facebook: f.facebook || null, hours: f.hours, languages: f.languages })
      .eq("slug", v.slug);
    if (error) console.error("[panel] saveBusiness:", error.message);
    if (error) return { status: "error", message: "No se pudo guardar. Inténtalo de nuevo en un momento.", values };
  }
  Object.assign(v, patch);
  if (dbMode()) await refreshCatalog(true);
  await logActivity(u, "negocio.datos", `Negocio ${v.name} (${v.slug})`, `Campos: ${changed.join(", ")}`);
  revalidatePath("/panel/negocio");
  revalidatePath("/[lang]/vendors/[slug]", "page");
  revalidatePath("/[lang]/producto/[slug]", "page");
  // The concrete page of every language too (ISR entries are stored per internal path).
  for (const l of LANGS) revalidatePath(`/${l}/vendors/${v.slug}`);
  return { status: "ok", message: "Datos guardados. Ya se ven en tu página pública." };
}

/** Name, category or legal / tax data: the request goes to the admin (e-mail + activity log), who changes it. */
export async function requestBusinessChange(_p: FormState, fd: FormData): Promise<FormState> {
  const me = await owner();
  if (!me) return NOT_OWNER;
  const text = s(fd, "request", 1500);
  if (text.length < 10) return { status: "error", field: "request", message: "Explica qué quieres cambiar (mínimo 10 caracteres)." };
  if (limited(`chg:${me.u.id}`, 5, 60 * 60_000)) return { status: "error", message: "Has enviado varias solicitudes seguidas. Inténtalo más tarde." };
  await notifyAdmin(`Cambio de datos solicitado: ${me.vendor.name}`, `${me.u.name} (${me.u.email}) pide cambiar datos de ${me.vendor.name} (${me.vendor.slug}):\n\n${text}`, "Ver negocios", `${SITE.url}/admin/negocios`);
  await logActivity(me.u, "negocio.cambio_solicitado", `Negocio ${me.vendor.name} (${me.vendor.slug})`, text);
  return { status: "ok", message: "Solicitud enviada. Te responderemos por email." };
}

// ---------------------------------------------------------------- team

export async function inviteEmployee(_p: FormState, fd: FormData): Promise<FormState> {
  const me = await owner();
  if (!me) return NOT_OWNER;
  const { u, vendor } = me;
  const name = s(fd, "name", 80);
  const email = s(fd, "email", 200).toLowerCase();
  const values = { name, email };
  if (name.length < 2) return { status: "error", field: "name", message: "Escribe el nombre.", values };
  if (!EMAIL_RE.test(email)) return { status: "error", field: "email", message: "El email no es válido.", values };
  if (limited(`team:${u.id}`, 20, 60 * 60_000)) return { status: "error", message: "Demasiadas invitaciones seguidas. Inténtalo más tarde.", values };
  const r = await addEmployee(vendor.slug, email, name);
  if (!r.ok) return { status: "error", message: r.error, values };
  await notify(email, "negocios", {
    lang: "es",
    subject: `${vendor.name} te ha invitado a VENGA!PASS`,
    heading: "Te han invitado al equipo",
    body: `Hola {{nombre}},\n\n${u.name} te ha añadido como empleado de ${vendor.name} en VENGA!PASS. Con tu cuenta puedes validar los bonos de los clientes: escanea el QR o escribe el código.\n\nEntra con este email (${email}): te enviamos un enlace de acceso, sin contraseña.`,
    ctaLabel: "Entrar y validar bonos",
    ctaUrl: `${SITE.url}/acceder?next=${encodeURIComponent("/panel/canjear")}`,
  }, name);
  await logActivity(u, "equipo.invitar", `Empleado ${email} de ${vendor.name} (${vendor.slug})`, r.created ? "Cuenta nueva" : "Cuenta existente");
  revalidatePath("/panel/equipo");
  return { status: "ok", message: `Invitación enviada a ${email}.` };
}

export async function removeEmployee(userId: string): Promise<FormState> {
  const me = await owner();
  if (!me) return NOT_OWNER;
  const r = await dropEmployee(me.vendor.slug, String(userId));
  if (!r.ok) return { status: "error", message: r.error };
  await logActivity(me.u, "equipo.quitar", `Empleado ${r.member.email} de ${me.vendor.name} (${me.vendor.slug})`);
  revalidatePath("/panel/equipo");
  return { status: "ok", message: `${r.member.name} ya no tiene acceso al panel.` };
}

// ---------------------------------------------------------------- offer photos (Supabase Storage, bucket "media")

const MAX_BYTES = 10 * 1024 * 1024;
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "image/avif": "avif" };
/** The file really is that image type (first bytes), not just named so. */
function sniff(b: Buffer, type: string) {
  const ascii = (from: number, to: number) => b.subarray(from, to).toString("latin1");
  switch (type) {
    case "image/jpeg": return b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
    case "image/png": return b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case "image/gif": return ascii(0, 4) === "GIF8";
    case "image/webp": return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";
    case "image/avif": return ascii(4, 8) === "ftyp" && /avi[fs]/.test(ascii(8, 32));
    default: return false;
  }
}

export type UploadResult = { ok: true; url: string } | { ok: false; error: string };

/** Uploads an offer photo with the service role to media/offers/<vendor>/<random>.<ext> and returns its public URL. */
export async function uploadOfferImage(fd: FormData): Promise<UploadResult> {
  const me = await owner();
  if (!me) return { ok: false, error: "Solo el titular del negocio puede subir fotos." };
  if (!dbMode()) return { ok: false, error: "La subida de fotos necesita la base de datos. Pega un enlace a la foto." };
  const file = fd.get("file");
  if (!(file instanceof File) || !file.size) return { ok: false, error: "Elige una foto." };
  const ext = TYPES[file.type];
  if (!ext) return { ok: false, error: "Formato no admitido: usa JPG, PNG, WebP, GIF o AVIF." };
  if (file.size > MAX_BYTES) return { ok: false, error: "La foto pesa más de 10 MB." };
  const buf = Buffer.from(await file.arrayBuffer());
  if (!sniff(buf, file.type)) return { ok: false, error: "El archivo no es una imagen válida." };
  if (limited(`img:${me.u.id}`, 40, 60 * 60_000)) return { ok: false, error: "Demasiadas fotos seguidas. Inténtalo más tarde." };
  const path = `offers/${me.vendor.slug}/${randomBytes(12).toString("hex")}.${ext}`;
  const store = createAdminClient().storage.from("media");
  const { error } = await store.upload(path, buf, { contentType: file.type, cacheControl: "31536000", upsert: false });
  if (error) console.error("[panel] upload:", error.message);
  if (error) return { ok: false, error: "No se pudo subir la foto. Inténtalo de nuevo en un momento." };
  return { ok: true, url: store.getPublicUrl(path).data.publicUrl };
}
