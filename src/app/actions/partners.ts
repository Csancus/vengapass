"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { getUser } from "@/lib/auth";
import { categories, offers, vendors } from "@/lib/data/catalog";
import { users } from "@/lib/data/ops";
import { notify, notifyAdmin } from "@/lib/email/notify";
import { contractText, CONTRACT_VERSION, DEFAULT_COMMISSION, hashText, normalizeIban, validIban, validTaxId } from "@/lib/partners/contract";
import { findApplicationByToken, get, insert, list, newId, newToken, update, type Feedback, type OfferSubmission, type PartnerApplication } from "@/lib/partners/store";
import { SITE } from "@/lib/queries";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { CategorySlug, Offer, Vendor } from "@/lib/types";

export type FormState = { status: "idle" | "ok" | "error"; message?: string; field?: string; values?: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const s = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
const CATS = new Set(categories.map((c) => c.slug as string));
const recent = new Map<string, number[]>();

async function clientInfo() {
  const h = await headers();
  return { ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local", ua: (h.get("user-agent") ?? "").slice(0, 300) };
}
function limited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= max) return true;
  recent.set(key, [...hits, now]);
  return false;
}
async function requireRoleIn(roles: string[]) {
  const u = await getUser();
  if (!u || !roles.includes(u.role)) throw new Error("forbidden");
  return u;
}
const requireAdmin = () => requireRoleIn(["admin"]);
const requireStaff = () => requireRoleIn(["admin", "editor"]); // editors moderate offers and reviews
const slugify = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

// ---------------------------------------------------------------- 1. application

export async function submitApplication(_p: FormState, fd: FormData): Promise<FormState> {
  const v = {
    firstName: s(fd, "firstName", 80), lastName: s(fd, "lastName", 120), company: s(fd, "company", 160),
    email: s(fd, "email", 200).toLowerCase(), phone: s(fd, "phone", 40), sector: s(fd, "sector", 30),
    address: s(fd, "address", 200), city: s(fd, "city", 80), state: s(fd, "state", 80), zip: s(fd, "zip", 12), country: s(fd, "country", 60) || "España",
    web: s(fd, "web", 200), instagram: s(fd, "instagram", 200), facebook: s(fd, "facebook", 200), description: s(fd, "description", 2000),
  };
  if (fd.get("website")) return { status: "ok" }; // honeypot
  if (v.firstName.length < 2 || v.company.length < 2 || !EMAIL_RE.test(v.email) || v.phone.length < 6 || !CATS.has(v.sector) || v.city.length < 2 || v.description.length < 10)
    return { status: "error", message: "invalid", values: v };
  const { ip } = await clientInfo();
  if (limited(`app:${ip}`, 5, 60 * 60_000)) return { status: "error", message: "rate", values: v };

  const existing = (await list("application")).find((a) => a.email === v.email && a.status !== "rechazada");
  if (existing) return { status: "ok" }; // already in the queue: don't duplicate, don't reveal

  const app: PartnerApplication = { id: newId("app"), createdAt: new Date().toISOString(), status: "nueva", lang: fd.get("lang") === "en" ? "en" : "es", ...v, sector: v.sector as CategorySlug };
  await insert("application", app);
  await notifyAdmin(
    `Nueva solicitud de negocio: ${app.company}`,
    `${app.firstName} ${app.lastName} (${app.email}, ${app.phone}) quiere unirse a Vengapass.\n\nSector: ${app.sector} · ${app.city}\n\n${app.description}`,
    "Revisar la solicitud",
    `${SITE.url}/admin/solicitudes`,
  );
  return { status: "ok" };
}

// ---------------------------------------------------------------- 2. approval

const contractLink = (a: PartnerApplication) => `${SITE.url}${a.lang === "en" ? "/en/complete-registration" : "/finalizar-registro"}?t=${a.token}`;

async function sendContractLink(a: PartnerApplication) {
  const en = a.lang === "en";
  await notify(a.email, "negocios", {
    lang: a.lang,
    subject: en ? "Your Vengapass application is approved" : "Tu solicitud en Vengapass está aprobada",
    preheader: en ? "Sign the agreement to activate your account" : "Firma el contrato para activar tu cuenta",
    heading: en ? "Welcome, {{nombre}}! One last step" : "¡Bienvenido, {{nombre}}! Falta un paso",
    body: en
      ? `We have reviewed ${a.company} and everything looks good.\n\nTo activate your account, open the link below, complete your billing details and sign the partnership agreement. It takes about 3 minutes.\n\nThe link is personal: please do not forward it.`
      : `Hemos revisado los datos de ${a.company} y todo está correcto.\n\nPara activar tu cuenta, abre el enlace, completa los datos de facturación y firma el contrato de colaboración. Son unos 3 minutos.\n\nEl enlace es personal: no lo reenvíes.`,
    ctaLabel: en ? "Complete registration" : "Finalizar registro",
    ctaUrl: contractLink(a),
  }, a.firstName);
}

export async function approveApplication(id: string): Promise<FormState> {
  await requireAdmin();
  const a = await get("application", id);
  if (!a || a.status === "firmada") return { status: "error", message: "No se puede aprobar esta solicitud." };
  const next = await update("application", id, { status: "aprobada", approvedAt: new Date().toISOString(), token: a.token ?? newToken() });
  await sendContractLink(next!);
  revalidatePath("/admin/solicitudes");
  return { status: "ok", message: `Aprobada. Enlace de contrato enviado a ${a.email}.` };
}

export async function resendContract(id: string): Promise<FormState> {
  await requireAdmin();
  const a = await get("application", id);
  if (!a || a.status !== "aprobada" || !a.token) return { status: "error", message: "La solicitud no está pendiente de firma." };
  await sendContractLink(a);
  return { status: "ok", message: `Enlace reenviado a ${a.email}.` };
}

export async function rejectApplication(id: string, reason: string): Promise<FormState> {
  await requireAdmin();
  const a = await get("application", id);
  if (!a || a.status === "firmada") return { status: "error", message: "No se puede rechazar esta solicitud." };
  await update("application", id, { status: "rechazada", rejectedAt: new Date().toISOString(), token: undefined });
  const en = a.lang === "en";
  await notify(a.email, "sencillo", {
    lang: a.lang,
    subject: en ? "About your Vengapass application" : "Sobre tu solicitud en Vengapass",
    heading: en ? "Hi {{nombre}}," : "Hola {{nombre}},",
    body: (en
      ? `Thank you for your interest in Vengapass. For now we cannot add ${a.company} to the platform.`
      : `Gracias por tu interés en Vengapass. Por ahora no podemos incorporar ${a.company} a la plataforma.`) +
      (reason.trim() ? `\n\n${reason.trim().slice(0, 1000)}` : "") +
      (en ? "\n\nIf you have questions, just reply to this email." : "\n\nSi tienes dudas, responde a este email."),
  }, a.firstName);
  revalidatePath("/admin/solicitudes");
  return { status: "ok", message: "Solicitud rechazada y aviso enviado." };
}

// ---------------------------------------------------------------- 3. contract + activation

export async function signContract(_p: FormState, fd: FormData): Promise<FormState> {
  const token = s(fd, "t", 100);
  const a = await findApplicationByToken(token);
  if (!a || a.status !== "aprobada") return { status: "error", message: "link" };
  const f = {
    empresa: s(fd, "legalName", 160), cif: s(fd, "taxId", 20).toUpperCase().replace(/[\s-]/g, ""), direccion: s(fd, "fiscalAddress", 250),
    representante: s(fd, "signerName", 120), dni: s(fd, "signerId", 20).toUpperCase().replace(/[\s-]/g, ""), iban: normalizeIban(s(fd, "iban", 40)),
  };
  const values = { ...f, iban: s(fd, "iban", 40) };
  if (f.empresa.length < 2) return { status: "error", field: "legalName", values };
  if (!validTaxId(f.cif)) return { status: "error", field: "taxId", values };
  if (f.direccion.length < 8) return { status: "error", field: "fiscalAddress", values };
  if (f.representante.length < 4) return { status: "error", field: "signerName", values };
  if (!validTaxId(f.dni)) return { status: "error", field: "signerId", values };
  if (!validIban(f.iban)) return { status: "error", field: "iban", values };
  const signature = String(fd.get("signature") ?? "");
  if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(signature) || signature.length < 1500 || signature.length > 400_000) return { status: "error", field: "signature", values };
  if (fd.get("accept") !== "on") return { status: "error", field: "accept", values };

  const { ip, ua } = await clientInfo();
  if (limited(`sign:${ip}`, 10, 60 * 60_000)) return { status: "error", message: "rate", values };
  const text = await contractText(f);
  const signedAt = new Date().toISOString();
  const contract = { version: CONTRACT_VERSION, textHash: hashText(text), text, legalName: f.empresa, taxId: f.cif, fiscalAddress: f.direccion, iban: f.iban, signerName: f.representante, signerId: f.dni, signature, ip, userAgent: ua, signedAt };

  const vendorSlug = await activatePartner(a, f.empresa);
  await update("application", a.id, { status: "firmada", contract, vendorSlug, token: undefined });

  const en = a.lang === "en";
  const loginUrl = `${SITE.url}${en ? "/en/login" : "/acceder"}?next=%2Fpanel`;
  await notify(a.email, "negocios", {
    lang: a.lang,
    subject: en ? "Your Vengapass account is active" : "Tu cuenta de Vengapass está activa",
    heading: en ? "All set, {{nombre}}" : "Todo listo, {{nombre}}",
    body: en
      ? `The agreement for ${a.company} is signed and your partner account is active.\n\nLog in with this email address (${a.email}): we send you a login link, no password needed. From your dashboard you can create your first offer, validate vouchers and see your payouts.\n\nYou can download the signed agreement from your dashboard (Business › Agreement).`
      : `El contrato de ${a.company} está firmado y tu cuenta de colaborador ya está activa.\n\nEntra con este email (${a.email}): te enviamos un enlace de acceso, sin contraseña. Desde tu panel puedes crear tu primera oferta, validar bonos y ver tus pagos.\n\nPuedes descargar el contrato firmado en tu panel (Negocio › Contrato).`,
    ctaLabel: en ? "Go to my dashboard" : "Entrar a mi panel",
    ctaUrl: loginUrl,
  }, a.firstName);
  await notifyAdmin(
    `Contrato firmado: ${a.company}`,
    `${f.representante} (DNI ${f.dni}) ha firmado el contrato ${CONTRACT_VERSION} en nombre de ${f.empresa} (${f.cif}).\n\nLa cuenta del colaborador está activa.`,
    "Ver el contrato",
    `${SITE.url}/admin/solicitudes/${a.id}`,
  );
  return { status: "ok" };
}

/** Creates the business + the owner's account. Returns the vendor slug. */
async function activatePartner(a: PartnerApplication, legalName: string): Promise<string> {
  let slug = slugify(a.company) || a.id;
  if (vendors.some((v) => v.slug === slug)) slug = `${slug}-${a.id.slice(-4)}`;
  const zone = guessZone(a.city);
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const db = createAdminClient();
    const { data: v, error } = await db
      .from("vendors")
      .insert({ slug, name: a.company, category: a.sector, zone, address: [a.address, a.zip, a.city].filter(Boolean).join(", "), phone: a.phone, web: a.web || null, instagram: a.instagram || null, facebook: a.facebook || null, description: a.description, status: "activo", commission: DEFAULT_COMMISSION, tax_name: legalName })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    const { data: created } = await db.auth.admin.createUser({ email: a.email, email_confirm: true, user_metadata: { name: `${a.firstName} ${a.lastName}`.trim() } });
    let uid = created?.user?.id;
    if (!uid) {
      const { data: all } = await db.auth.admin.listUsers({ perPage: 1000 });
      uid = all?.users.find((u) => u.email?.toLowerCase() === a.email)?.id;
    }
    if (uid) await db.from("profiles").upsert({ id: uid, name: `${a.firstName} ${a.lastName}`.trim(), role: "colaborador", vendor_id: v.id, city: a.city });
    return slug;
  }
  // Preview: add to the in-memory catalogue so the demo login and the dashboard work right away.
  const vendor: Vendor = {
    slug, name: a.company, category: a.sector, zone, address: [a.address, a.zip, a.city].filter(Boolean).join(", "), phone: a.phone,
    web: a.web || undefined, instagram: a.instagram || undefined, facebook: a.facebook || undefined, description: a.description,
    rating: 0, reviews: 0, status: "activo", commission: DEFAULT_COMMISSION, joined: new Date().toISOString().slice(0, 10), languages: ["Español"], hours: "",
  };
  vendors.push(vendor);
  if (!users.some((u) => u.email === a.email)) users.push({ id: `u-${a.id}`, name: `${a.firstName} ${a.lastName}`.trim(), email: a.email, role: "colaborador", vendor: slug, createdAt: vendor.joined, city: a.city });
  return slug;
}

const ZONE_BY_CITY: [RegExp, string][] = [
  [/adeje|fañabé|duque|san eugenio|torviscas/i, "costa-adeje"], [/américas|americas|arona|cristianos/i, "playa-de-las-americas"],
  [/médano|medano|granadilla/i, "el-medano"], [/orotava/i, "la-orotava"], [/puerto de la cruz/i, "puerto-de-la-cruz"],
  [/laguna/i, "la-laguna"], [/santa cruz/i, "santa-cruz-de-tenerife"],
];
const guessZone = (city: string) => ZONE_BY_CITY.find(([re]) => re.test(city))?.[1] ?? "santa-cruz-de-tenerife";

// ---------------------------------------------------------------- 4. offers

export async function submitOffer(_p: FormState, fd: FormData): Promise<FormState> {
  const u = await getUser();
  if (!u || u.role !== "colaborador" || !u.vendor) return { status: "error", message: "Solo el titular del negocio puede crear ofertas." };
  const vendor = vendors.find((v) => v.slug === u.vendor);
  const lines = (k: string) => s(fd, k, 3000).split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 20);
  const o: OfferSubmission = {
    id: newId("off"), createdAt: new Date().toISOString(), status: "pendiente", vendorSlug: u.vendor, vendorName: vendor?.name ?? u.vendor, ownerEmail: u.email,
    title: s(fd, "title", 110), summary: s(fd, "summary", 400), price: Number(fd.get("price")), originalPrice: Number(fd.get("originalPrice")),
    validityDays: Math.min(365, Math.max(7, Number(fd.get("validityDays")) || 90)), category: s(fd, "category", 30) as CategorySlug, zone: s(fd, "zone", 60),
    image: s(fd, "image", 500), includes: lines("includes"), conditions: lines("conditions"), days: fd.getAll("days").map(String).slice(0, 7),
    stock: Number(fd.get("stock")) > 0 ? Number(fd.get("stock")) : undefined,
  };
  if (o.title.length < 8 || o.summary.length < 10) return { status: "error", message: "Completa el título y el resumen." };
  if (!(o.price > 0) || !(o.originalPrice >= o.price)) return { status: "error", message: "El precio Vengapass debe ser mayor que 0 y no superar el precio normal." };
  if (!CATS.has(o.category)) return { status: "error", message: "Elige una categoría." };
  await insert("offer", o);
  await notifyAdmin(`Oferta para revisar: ${o.title}`, `${o.vendorName} ha enviado una oferta: ${o.title}\n\n${o.price} € (antes ${o.originalPrice} €), validez ${o.validityDays} días.`, "Revisar la oferta", `${SITE.url}/admin/ofertas`);
  revalidatePath("/panel/ofertas");
  return { status: "ok", message: "Oferta enviada a revisión. Te avisamos por email cuando esté publicada." };
}

export async function reviewOffer(id: string, decision: "publicada" | "rechazada", note: string): Promise<FormState> {
  await requireStaff();
  const o = await get("offer", id);
  if (!o || o.status !== "pendiente") return { status: "error", message: "La oferta ya no está pendiente." };
  let publishedSlug: string | undefined;
  if (decision === "publicada") publishedSlug = await publishOffer(o);
  await update("offer", id, { status: decision, note: note.trim().slice(0, 1000) || undefined, publishedSlug });
  await notify(o.ownerEmail, "negocios", decision === "publicada"
    ? { subject: `Tu oferta está publicada: ${o.title}`, heading: "Tu oferta ya está a la venta", body: `Hemos revisado y publicado «${o.title}». Ya aparece en Vengapass y los clientes pueden comprarla.${note.trim() ? `\n\nNota del equipo: ${note.trim()}` : ""}`, ctaLabel: "Ver la oferta", ctaUrl: `${SITE.url}/producto/${publishedSlug}`, lang: "es" }
    : { subject: `Tu oferta necesita cambios: ${o.title}`, heading: "Revisa tu oferta", body: `Hemos revisado «${o.title}» y por ahora no podemos publicarla.${note.trim() ? `\n\nMotivo: ${note.trim()}` : ""}\n\nPuedes crearla de nuevo con los cambios desde tu panel.`, ctaLabel: "Ir a mis ofertas", ctaUrl: `${SITE.url}/panel/ofertas`, lang: "es" });
  revalidatePath("/admin/ofertas");
  revalidatePath("/panel/ofertas");
  if (decision === "publicada") revalidatePath("/[lang]", "layout"); // shop, category and zone listings
  return { status: "ok", message: decision === "publicada" ? "Oferta publicada y negocio avisado." : "Oferta rechazada y negocio avisado." };
}

async function publishOffer(o: OfferSubmission): Promise<string> {
  let slug = slugify(o.title);
  if (offers.some((x) => x.slug === slug)) slug = `${slug}-${o.id.slice(-4)}`;
  const sections = [
    { title: "La oferta", body: o.summary },
    ...(o.includes.length ? [{ title: "Incluye", list: o.includes }] : []),
    ...(o.days.length && o.days.length < 7 ? [{ title: "Días válidos", body: o.days.join(", ") }] : []),
  ];
  const image = o.image || "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200&q=75&auto=format&fit=crop";
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const db = createAdminClient();
    const { data: v } = await db.from("vendors").select("id").eq("slug", o.vendorSlug).single();
    await db.from("offers").insert({ slug, vendor_id: v?.id, category: o.category, zones: [o.zone], title: o.title, short_title: o.title.slice(0, 60), summary: o.summary, sections, conditions: o.conditions, images: [image], price: o.price, original_price: o.originalPrice, validity_days: o.validityDays, stock: o.stock ?? null, status: "publicada" });
    return slug;
  }
  const offer: Offer = {
    id: Math.max(...offers.map((x) => x.id)) + 1, slug, title: o.title, shortTitle: o.title.slice(0, 60), vendor: o.vendorSlug, category: o.category, zones: [o.zone],
    images: [image], price: o.price, originalPrice: o.originalPrice, validityDays: o.validityDays, summary: o.summary, sections, conditions: o.conditions,
    tags: [], sold: 0, rating: 0, reviews: 0, stock: o.stock, status: "publicada", createdAt: new Date().toISOString().slice(0, 10),
  };
  offers.push(offer);
  return slug;
}

// ---------------------------------------------------------------- 5. customer feedback

export async function submitFeedback(_p: FormState, fd: FormData): Promise<FormState> {
  const v = { vendorSlug: s(fd, "vendor", 120), orderId: s(fd, "orderId", 40), rating: Number(fd.get("rating")), comment: s(fd, "comment", 2000), name: s(fd, "name", 80), email: s(fd, "email", 200).toLowerCase() };
  if (fd.get("website")) return { status: "ok" };
  const values = { ...v, rating: String(v.rating) };
  if (!vendors.some((x) => x.slug === v.vendorSlug)) return { status: "error", field: "vendor", values };
  if (!(v.rating >= 1 && v.rating <= 5)) return { status: "error", field: "rating", values };
  if (v.comment.length < 10) return { status: "error", field: "comment", values };
  if (v.name.length < 2 || !EMAIL_RE.test(v.email)) return { status: "error", field: "email", values };
  const { ip } = await clientInfo();
  if (limited(`fb:${ip}`, 5, 60 * 60_000)) return { status: "error", message: "rate", values };
  const f: Feedback = { id: newId("fb"), createdAt: new Date().toISOString(), status: "nueva", lang: fd.get("lang") === "en" ? "en" : "es", ...v, orderId: v.orderId || undefined };
  await insert("feedback", f);
  const vname = vendors.find((x) => x.slug === v.vendorSlug)?.name;
  await notifyAdmin(`Nueva opinión (${v.rating}★): ${vname}`, `${v.name} (${v.email}) ha dejado una opinión sobre ${vname}:\n\n«${v.comment}»`, "Moderar opiniones", `${SITE.url}/admin/opiniones`);
  return { status: "ok" };
}

export async function moderateFeedback(id: string, status: "publicada" | "oculta"): Promise<FormState> {
  await requireStaff();
  const f = await update("feedback", id, { status });
  if (!f) return { status: "error", message: "No encontrada." };
  revalidatePath("/admin/opiniones");
  revalidatePath("/[lang]/vendors/[slug]", "page");
  return { status: "ok", message: status === "publicada" ? "Opinión publicada." : "Opinión oculta." };
}
