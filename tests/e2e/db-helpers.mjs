// Shared helpers of the database-mode suites (supabase-*.mjs). Not a suite itself.
// Env: run.sh sources .env.test (the Supabase TEST project); CI sets the same variables as secrets.
import fs from "node:fs";
import { createHmac } from "node:crypto";
import { chromium } from "playwright";
import { createClient } from "@supabase/supabase-js";

if (fs.existsSync(".env.test")) process.loadEnvFile(".env.test");
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
if (!URL_ || !process.env.SUPABASE_SERVICE_ROLE_KEY) throw new Error("Supabase TEST env missing (.env.test)");
// Never the live project.
if (URL_.includes("jutxadykboxztvwyitux")) throw new Error("refusing to run against the live Supabase project");

export const base = "http://localhost:3311";
export const N = Date.now() % 100000;
export const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
export const step = async (n, f) => { try { await f(); } catch (e) { ok(false, `${n}: ${e.message.split("\n")[0]}`); } };
export const db = createClient(URL_, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
export const anonClient = () => createClient(URL_, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, { auth: { persistSession: false } });
export const b = await chromium.launch();
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const ADMIN = "e2e-admin@vengapass.test";

// ---------------------------------------------------------------- users

export async function findUserId(email) {
  const { data } = await db.auth.admin.listUsers({ perPage: 1000 });
  return data.users.find((u) => u.email === email)?.id;
}

/** Auth user + profiles row (role, vendor, name, marketing consent). Returns the user id. */
export async function ensureUser(email, profile = {}) {
  let id = await findUserId(email);
  if (!id) {
    const { data, error } = await db.auth.admin.createUser({ email, email_confirm: true });
    if (error) throw error;
    id = data.user.id;
  }
  const { error } = await db.from("profiles").upsert({ id, name: profile.name ?? email.split("@")[0], role: profile.role ?? "cliente", vendor_id: profile.vendor_id ?? null, marketing_opt_in: !!profile.marketing });
  if (error) throw error;
  return id;
}

export async function deleteUsers(emails) {
  const { data } = await db.auth.admin.listUsers({ perPage: 1000 });
  for (const u of data.users.filter((x) => emails.includes(x.email))) {
    await db.from("favorites").delete().eq("user_id", u.id);
    await db.auth.admin.deleteUser(u.id);
  }
}

export async function hashedToken(email) {
  const { data, error } = await db.auth.admin.generateLink({ type: "magiclink", email });
  if (error) throw error;
  return data.properties.hashed_token;
}

/** Logs in through the real magic-link route (no e-mail is sent). */
export async function linkLogin(email, next) {
  const p = await (await b.newContext({ viewport: { width: 1366, height: 950 } })).newPage();
  await p.goto(`${base}/auth/confirm?token_hash=${await hashedToken(email)}&type=magiclink${next ? `&next=${encodeURIComponent(next)}` : ""}`);
  return p;
}

export async function adminPage() {
  const uid = await ensureUser(ADMIN, { name: "E2E Admin", role: "admin" });
  return { uid, page: await linkLogin(ADMIN) };
}

// ---------------------------------------------------------------- outbox (Admin › Emails, RESEND_API_KEY empty)

export async function outboxItems(admin, text) {
  await admin.goto(base + "/admin/emails");
  const box = admin.locator("[data-testid=outbox] li");
  return text ? box.filter({ hasText: text }) : box;
}
export async function outboxLink(admin, ...texts) {
  let li = await outboxItems(admin);
  for (const t of texts) li = li.filter({ hasText: t });
  const href = await li.first().getByRole("link").getAttribute("href");
  return href.startsWith("http") ? href.replace(/^https?:\/\/[^/]+/, base) : base + href;
}

// ---------------------------------------------------------------- partner onboarding (UI, everything in the database)

export async function applyPartner(email, company) {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/registro-de-vendedor");
  for (const [k, v] of Object.entries({ firstName: "Lola", lastName: "Prueba", company, email, phone: "600123123", address: "Calle Mayor 5", city: "Adeje", zip: "38670", description: "Negocio de prueba para el flujo en base de datos." })) await p.fill(`#${k}`, v);
  await p.selectOption("#sector", "restaurantes");
  await p.locator("form input[type=checkbox][required]").check();
  await p.getByRole("button", { name: "Solicitar alta" }).click();
  await p.waitForURL("**/registro-enviado", { timeout: 15000 });
  await p.context().close();
}

export async function approvePartner(admin, email, company) {
  await admin.goto(base + "/admin/solicitudes");
  const card = admin.locator("div.flex-wrap").filter({ hasText: company }).filter({ has: admin.getByRole("button", { name: "Aprobar y enviar contrato" }) }).last();
  await card.getByRole("button", { name: "Aprobar y enviar contrato" }).click();
  await admin.waitForSelector("text=Pendiente de firma");
  return outboxLink(admin, "Finalizar el registro", email);
}

export async function signContract(url) {
  const p = await (await b.newContext({ viewport: { width: 1366, height: 950 } })).newPage();
  await p.goto(url);
  await p.fill("#taxId", "B76543214"); await p.fill("#signerId", "12345678Z");
  const pad = p.getByTestId("signature-pad"); await pad.scrollIntoViewIfNeeded(); const bb = await pad.boundingBox();
  await p.mouse.move(bb.x + 30, bb.y + 100); await p.mouse.down();
  for (let i = 0; i < 40; i++) await p.mouse.move(bb.x + 30 + i * 8, bb.y + 100 - Math.sin(i / 3) * 40);
  await p.mouse.up();
  await p.fill("#password", "Prueba2026x"); await p.fill("#password2", "Prueba2026x"); await p.locator("input[name=accept]").check();
  await p.getByRole("button", { name: "Firmar y activar mi cuenta" }).click();
  await p.waitForSelector("text=¡Cuenta activada!", { timeout: 20000 });
  await p.context().close();
}

/** Partner submits an offer, staff publishes it. Returns the offers row (id, slug). */
export async function publishNewOffer(partner, admin, title, { price = "29", originalPrice = "40", validityDays } = {}) {
  await partner.goto(base + "/panel/ofertas/nueva");
  await partner.fill("input[name=title]", title);
  await partner.fill("textarea[name=summary]", "Seis tapas canarias y dos bebidas en nuestra terraza.");
  await partner.fill("input[name=originalPrice]", originalPrice); await partner.fill("input[name=price]", price);
  if (validityDays) await partner.fill("input[name=validityDays]", String(validityDays));
  await partner.fill("textarea[name=includes]", "6 tapas\n2 bebidas");
  await partner.getByRole("button", { name: "Enviar a revisión" }).click();
  await partner.waitForURL("**/panel/ofertas");
  await admin.goto(base + "/admin/ofertas");
  await admin.locator("li").filter({ hasText: title }).getByRole("button", { name: "Publicar" }).click();
  for (let i = 0; i < 20; i++) {
    const { data } = await db.from("offers").select("id, slug, status, title").eq("title", title).maybeSingle();
    if (data) return data;
    await sleep(500);
  }
  throw new Error("offer not published: " + title);
}

// ---------------------------------------------------------------- checkout (simulated payment)

/** Buys one voucher of the offer. page: an existing (logged-in) page, or a fresh guest one. Returns { orderId, code, page, confirmUrl }. */
export async function buy(slug, { name = "Ana Bono", email, page, marketing = false } = {}) {
  const p = page ?? (await (await b.newContext()).newPage());
  await p.goto(`${base}/producto/${slug}`);
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.waitForSelector("#name");
  await p.fill("#name", name); await p.fill("#email", email);
  if (marketing) await p.locator("input[name=marketing]").check();
  await p.locator("input[name=terms]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 20000 });
  const orderId = new URL(p.url()).searchParams.get("pedido");
  const code = (await p.locator("text=/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/").first().textContent()).trim().match(/VP-[A-Z0-9]{4}-[A-Z0-9]{4}/)[0];
  return { orderId, code, page: p, confirmUrl: p.url() };
}

/** offers.sold of a shared (seeded) offer: suites that buy it put the counter back in their cleanup. */
export const soldOf = async (id) => (await db.from("offers").select("sold").eq("id", id).single()).data.sold;
export const restoreSold = (id, n) => db.from("offers").update({ sold: n }).eq("id", id);

export async function voucherRow(code) {
  const { data } = await db.from("commerce_records").select("id, status, ref, data").eq("kind", "voucher").eq("id", code).maybeSingle();
  return data;
}
export async function orderRow(id) {
  const { data } = await db.from("commerce_records").select("id, status, ref, data").eq("kind", "order").eq("id", id).maybeSingle();
  return data;
}
/** Changes fields of a commerce record's payload directly in the database (test setup: dates in the past etc.). */
export async function patchCommerce(kind, id, patch) {
  const { data } = await db.from("commerce_records").select("data").eq("kind", kind).eq("id", id).single();
  const { error } = await db.from("commerce_records").update({ data: { ...data.data, ...patch } }).eq("kind", kind).eq("id", id);
  if (error) throw error;
}
export async function patchPartnerRecord(id, patch) {
  const { data } = await db.from("partner_records").select("data").eq("id", id).single();
  const { error } = await db.from("partner_records").update({ data: { ...data.data, ...patch } }).eq("id", id);
  if (error) throw error;
}

// ---------------------------------------------------------------- PDFs, CSV, unsubscribe tokens

export const isPdf = async (r) => r.status() === 200 && (r.headers()["content-type"] ?? "").includes("application/pdf") && (await r.body()).subarray(0, 5).toString() === "%PDF-";

/** Same HMAC as src/lib/email/send.ts. The server reads EMAIL_UNSUB_SECRET from .env.local (or falls back to the service key). */
export function unsubToken(email) {
  let secret = process.env.EMAIL_UNSUB_SECRET;
  if (!secret && fs.existsSync(".env.local")) secret = fs.readFileSync(".env.local", "utf8").match(/^EMAIL_UNSUB_SECRET=(.*)$/m)?.[1]?.trim().replace(/^["']|["']$/g, "");
  secret ||= process.env.SUPABASE_SERVICE_ROLE_KEY;
  return createHmac("sha256", secret).update(email.toLowerCase()).digest("base64url").slice(0, 32);
}

export const prevMonth = (k = 1) => {
  const d = new Date(new Intl.DateTimeFormat("sv-SE", { timeZone: "Atlantic/Canary" }).format(new Date()) + "T12:00:00Z");
  d.setUTCDate(15); d.setUTCMonth(d.getUTCMonth() - k);
  return d.toISOString().slice(0, 7);
};
export const thisMonth = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Atlantic/Canary", year: "numeric", month: "2-digit" }).format(new Date());

// ---------------------------------------------------------------- cleanup

/** Removes everything a test partner left: commerce records of its offers, offers, vendor, accounts, partner records. */
export async function cleanupVendor(vendorSlug, emails = []) {
  if (vendorSlug) {
    const { data: v } = await db.from("vendors").select("id").eq("slug", vendorSlug).maybeSingle();
    if (v) {
      const { data: offs } = await db.from("offers").select("id").eq("vendor_id", v.id);
      const ids = (offs ?? []).map((o) => String(o.id));
      if (ids.length) {
        const { data: vs } = await db.from("commerce_records").select("id, data").eq("kind", "voucher").in("data->>offerId", ids);
        const orders = [...new Set((vs ?? []).map((x) => x.data.orderId))];
        if (vs?.length) await db.from("commerce_records").delete().eq("kind", "voucher").in("id", vs.map((x) => x.id));
        if (orders.length) await db.from("commerce_records").delete().eq("kind", "order").in("id", orders);
        await db.from("favorites").delete().in("offer_id", ids.map(Number));
        await db.from("offers").delete().eq("vendor_id", v.id);
      }
      await db.from("commerce_records").delete().eq("kind", "coupon").eq("data->>vendor", vendorSlug);
      await db.from("profiles").update({ vendor_id: null }).eq("vendor_id", v.id);
      await db.from("vendors").delete().eq("id", v.id);
    }
    await db.from("voucher_reviews").delete().eq("vendor_slug", vendorSlug); // no-op if the table is not there
    for (const k of ["offer", "feedback", "payout", "exit"]) await db.from("partner_records").delete().eq("kind", k).eq("data->>vendorSlug", vendorSlug);
    await db.from("partner_records").delete().eq("kind", "application").eq("data->>vendorSlug", vendorSlug);
  }
  for (const e of emails) await db.from("partner_records").delete().eq("kind", "application").eq("data->>email", e);
  if (emails.length) await deleteUsers(emails);
}

/** Activity entries written by this run (their target or details mention the run marker). */
export async function cleanupActivity(marker) {
  await db.from("partner_records").delete().eq("kind", "activity").ilike("data->>target", `%${marker}%`);
}
