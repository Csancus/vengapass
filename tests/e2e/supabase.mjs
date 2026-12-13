// Database-mode smoke test: run against a build made WITH the Supabase env (.env.local), e.g.
//   npm run build && bash tests/e2e/run.sh supabase
// Uses the service role to create a test admin and a login link (no e-mail is sent), then checks that
// the catalogue comes from the database, the magic-link route logs in, and dashboards read real data.
import fs from "node:fs";
import { chromium } from "playwright";
import { createClient } from "@supabase/supabase-js";

// Env already set (run.sh sources .env.test; CI sets secrets) wins over the files.
for (const f of [".env.test", ".env.local"]) if (fs.existsSync(f)) process.loadEnvFile(f);
const base = "http://localhost:3311";
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
const step = async (n, f) => { try { await f(); } catch (e) { ok(false, `${n}: ${e.message.split("\n")[0]}`); } };
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const b = await chromium.launch();
const ADMIN = "e2e-admin@vengapass.test";
let target, page;

await step("catalogue in the database", async () => {
  const { data, error } = await db.from("offers").select("id, slug, title, short_title").eq("status", "publicada").order("id").limit(1);
  if (error) throw error;
  target = data[0];
  ok(!!target, `offers table has published rows (${target?.slug})`);
});

await step("public pages render from the catalogue", async () => {
  const p = await (await b.newContext()).newPage();
  const r = await p.goto(`${base}/producto/${target.slug}`);
  ok(r.status() === 200, `/producto/${target.slug} 200`);
  ok((await p.content()).includes(target.title.slice(0, 20)), "offer title on the product page");
  const shop = await p.goto(`${base}/tienda`);
  ok(shop.status() === 200, "/tienda 200");
  await p.close();
});

await step("test admin + login link", async () => {
  const { data: list } = await db.auth.admin.listUsers({ perPage: 1000 });
  let uid = list.users.find((u) => u.email === ADMIN)?.id;
  if (!uid) uid = (await db.auth.admin.createUser({ email: ADMIN, email_confirm: true })).data.user.id;
  const { error: pe } = await db.from("profiles").upsert({ id: uid, name: "E2E Admin", role: "admin" });
  if (pe) throw pe;
  const { data, error } = await db.auth.admin.generateLink({ type: "magiclink", email: ADMIN });
  if (error) throw error;
  page = await (await b.newContext()).newPage();
  await page.goto(`${base}/auth/confirm?token_hash=${data.properties.hashed_token}&type=magiclink`);
  ok(new URL(page.url()).pathname.startsWith("/admin"), `magic link logs the admin in (${new URL(page.url()).pathname})`);
});

// ---------- full partner + commerce flow, everything written to the database ----------
const linkLogin = async (email) => {
  const { data, error } = await db.auth.admin.generateLink({ type: "magiclink", email });
  if (error) throw error;
  const p = await (await b.newContext({ viewport: { width: 1366, height: 950 } })).newPage();
  await p.goto(`${base}/auth/confirm?token_hash=${data.properties.hashed_token}&type=magiclink`);
  return p;
};
const N = Date.now() % 100000;
const EMAIL = `bar${N}@ejemplo-test.es`, COMPANY = `Bar Prueba DB ${N}`, OFFER = `Menú de tapas DB ${N}`;
let contractUrl, vendorSlug, offerSlug, offerId, partner;

await step("db: apply + approve", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/registro-de-vendedor");
  for (const [k, v] of Object.entries({ firstName: "Lola", lastName: "Prueba", company: COMPANY, email: EMAIL, phone: "600123123", address: "Calle Mayor 5", city: "Adeje", zip: "38670", description: "Bar de tapas de prueba para el flujo en base de datos." })) await p.fill(`#${k}`, v);
  await p.selectOption("#sector", "restaurantes");
  await p.locator("form input[type=checkbox][required]").check();
  await p.getByRole("button", { name: "Solicitar alta" }).click();
  await p.waitForURL("**/registro-enviado", { timeout: 15000 });
  const { data: apps } = await db.from("partner_records").select("id").eq("kind", "application").eq("data->>email", EMAIL);
  ok(apps?.length === 1, "application stored in partner_records");
  await page.goto(base + "/admin/solicitudes");
  const card = page.locator("div.flex-wrap").filter({ hasText: COMPANY }).filter({ has: page.getByRole("button", { name: "Aprobar y enviar contrato" }) }).last();
  await card.getByRole("button", { name: "Aprobar y enviar contrato" }).click();
  await page.waitForSelector("text=Pendiente de firma");
  await page.goto(base + "/admin/emails");
  contractUrl = await page.locator("[data-testid=outbox] li").filter({ hasText: "Finalizar el registro" }).first().getByRole("link").getAttribute("href");
  ok(/finalizar-registro\?t=/.test(contractUrl ?? ""), "approved, contract link in the outbox");
});

await step("db: sign → vendor + account in the database", async () => {
  const p = await (await b.newContext({ viewport: { width: 1366, height: 950 } })).newPage();
  await p.goto(contractUrl.startsWith("http") ? contractUrl.replace(/^https?:\/\/[^/]+/, base) : base + contractUrl);
  await p.fill("#taxId", "B76543214"); await p.fill("#signerId", "12345678Z");
  const pad = p.getByTestId("signature-pad"); await pad.scrollIntoViewIfNeeded(); const bb = await pad.boundingBox();
  await p.mouse.move(bb.x + 30, bb.y + 100); await p.mouse.down();
  for (let i = 0; i < 40; i++) await p.mouse.move(bb.x + 30 + i * 8, bb.y + 100 - Math.sin(i / 3) * 40);
  await p.mouse.up();
  await p.fill("#password", "Prueba2026x"); await p.fill("#password2", "Prueba2026x"); await p.locator("input[name=accept]").check();
  await p.getByRole("button", { name: "Firmar y activar mi cuenta" }).click();
  await p.waitForSelector("text=¡Cuenta activada!", { timeout: 20000 });
  const { data: v } = await db.from("vendors").select("id, slug, commission, status").eq("name", COMPANY).maybeSingle();
  vendorSlug = v?.slug;
  ok(v?.status === "activo" && Number(v.commission) === 30, `vendors row created (${vendorSlug}, 30 %)`);
  const { data: prof } = await db.from("profiles").select("role, vendor_id").eq("vendor_id", v?.id).maybeSingle();
  ok(prof?.role === "colaborador", "partner account with role colaborador");
});

await step("db: partner logs in with the password chosen at signing", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/acceder");
  await p.fill("#email", EMAIL); await p.fill("#password", "Incorrecta99");
  await p.getByRole("button", { name: "Entrar", exact: true }).click();
  await p.waitForSelector("text=Email o contraseña incorrectos.", { timeout: 15000 });
  ok(true, "wrong password rejected (Supabase Auth)");
  await p.fill("#password", "Prueba2026x");
  await p.getByRole("button", { name: "Entrar", exact: true }).click();
  await p.waitForURL((u) => u.pathname.startsWith("/panel"), { timeout: 20000 });
  ok(true, "email + password → /panel (Supabase Auth)");
  await p.goto(base + "/panel/contrasena");
  await p.fill("#password", "NuevaClave2027"); await p.fill("#password2", "NuevaClave2027");
  await p.getByRole("button", { name: "Guardar contraseña" }).click();
  await p.waitForSelector("text=Contraseña guardada", { timeout: 15000 });
  ok(true, "password changed in Panel › Contraseña (Supabase Auth)");
  await p.context().close();
});

await step("db: partner logs in, submits offer, admin publishes", async () => {
  partner = await linkLogin(EMAIL);
  ok(new URL(partner.url()).pathname === "/panel", `partner magic link → /panel (${new URL(partner.url()).pathname})`);
  await partner.goto(base + "/panel/ofertas/nueva");
  await partner.fill("input[name=title]", OFFER);
  await partner.fill("textarea[name=summary]", "Seis tapas canarias y dos bebidas en nuestra terraza.");
  await partner.fill("input[name=originalPrice]", "40"); await partner.fill("input[name=price]", "29");
  await partner.fill("textarea[name=includes]", "6 tapas\n2 bebidas");
  await partner.getByRole("button", { name: "Enviar a revisión" }).click();
  await partner.waitForURL("**/panel/ofertas");
  await page.goto(base + "/admin/ofertas");
  await page.locator("li").filter({ hasText: OFFER }).getByRole("button", { name: "Publicar" }).click();
  await page.waitForTimeout(2000);
  const { data: o } = await db.from("offers").select("id, slug, status, vendors(slug)").eq("title", OFFER).maybeSingle();
  offerSlug = o?.slug; offerId = o?.id;
  ok(o?.status === "publicada" && o?.vendors?.slug === vendorSlug, `offers row published (${offerSlug})`);
  const pub = await (await b.newContext()).newPage();
  const r = await pub.goto(`${base}/producto/${offerSlug}`);
  ok(r.status() === 200 && (await pub.locator("h1").textContent()).includes(OFFER), "new offer page live right after publishing");
  await pub.close();
});

let code, orderId;
await step("db: checkout → order + voucher in commerce_records", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(`${base}/producto/${offerSlug}`);
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.fill("#name", "Ana Bono"); await p.fill("#email", `ana${N}@example.com`);
  await p.locator("input[type=checkbox][required]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 15000 });
  const { data: vs } = await db.from("commerce_records").select("id, status, data").eq("kind", "voucher").order("created_at", { ascending: false }).limit(5);
  const mine = vs?.find((x) => Number(x.data.offerId) === Number(offerId));
  code = mine?.id; orderId = mine?.data.orderId;
  ok(!!code && mine.status === "activo", `voucher stored (${code})`);
});

await step("db: partner redeems the voucher", async () => {
  await partner.goto(base + "/panel/canjear");
  await partner.fill('input[aria-label="Código del bono"]', code);
  await partner.keyboard.press("Enter");
  await partner.waitForSelector("text=Bono válido");
  await partner.getByRole("button", { name: "Canjear ahora" }).click();
  await partner.waitForSelector("text=/Ya canjeado/");
  const { data: v } = await db.from("commerce_records").select("status").eq("kind", "voucher").eq("id", code).maybeSingle();
  ok(v?.status === "canjeado", "redemption saved in the database");
});

await step("db: pause + reactivate offer", async () => {
  await partner.goto(base + "/panel/ofertas");
  await partner.locator(`button[aria-label='Pausar ${OFFER}']`).click();
  await partner.waitForTimeout(1500);
  let { data: o } = await db.from("offers").select("status").eq("id", offerId).maybeSingle();
  ok(o?.status === "pausada", "pause saved in the database");
  await partner.goto(base + "/panel/ofertas");
  await partner.locator(`button[aria-label='Activar ${OFFER}']`).click();
  await partner.waitForTimeout(1500);
  ({ data: o } = await db.from("offers").select("status").eq("id", offerId).maybeSingle());
  ok(o?.status === "publicada", "reactivation saved in the database");
});

const CP = `DB${N}`;
let cpOrder, cpCode;
await step("db: partner coupon → checkout → atomic use counter", async () => {
  await partner.goto(base + "/panel/cupones");
  await partner.fill("#cp-code", CP);
  await partner.fill("#cp-value", "10");
  await partner.getByRole("button", { name: "Crear cupón" }).click();
  await partner.waitForSelector(`text=Cupón ${CP} creado.`);
  const p = await (await b.newContext()).newPage();
  await p.goto(`${base}/producto/${offerSlug}`);
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.waitForSelector("#coupon");
  await p.fill("#coupon", CP.toLowerCase());
  await p.getByRole("button", { name: "Aplicar" }).click();
  await p.waitForSelector('text="Descuento"');
  await p.fill("#name", "Cupon Test"); await p.fill("#email", `cupon${N}@example.com`);
  await p.locator("input[type=checkbox][required]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 15000 });
  const { data: cp } = await db.from("commerce_records").select("data").eq("kind", "coupon").eq("ref", CP).maybeSingle();
  ok(Number(cp?.data.uses) === 1, `coupon use counted in the database (${cp?.data.uses})`);
  const { data: vs } = await db.from("commerce_records").select("id, data").eq("kind", "voucher").order("created_at", { ascending: false }).limit(5);
  const v = vs?.find((x) => Number(x.data.offerId) === Number(offerId));
  cpCode = v?.id; cpOrder = v?.data.orderId;
  ok(Number(v?.data.paid) < 29, `discounted voucher (paid ${v?.data.paid})`);
});

await step("db: sale e-mail reaches the owner of a business without online application", async () => {
  // Like a vendor migrated from WordPress: vendor + offer rows written directly, owner = a colaborador profile, no application.
  const OWNER = `owner${N}@vengapass.test`, VSLUG = `migrado-${N}`, OSLUG = `oferta-migrada-${N}`;
  const { data: v, error: ve } = await db.from("vendors").insert({ slug: VSLUG, name: `Negocio Migrado ${N}`, category: "restaurantes", zone: "costa-adeje", status: "activo", description: "Migrado de WP (test)." }).select("id").single();
  if (ve) throw ve;
  const { data: o, error: oe } = await db.from("offers").insert({ slug: OSLUG, vendor_id: v.id, category: "restaurantes", zones: ["costa-adeje"], title: `Oferta migrada ${N}`, short_title: `Oferta migrada ${N}`, summary: "Test", images: ["https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200"], price: 20, original_price: 30, status: "publicada" }).select("id").single();
  if (oe) throw oe;
  const uid = (await db.auth.admin.createUser({ email: OWNER, email_confirm: true })).data.user.id;
  const { error: pe } = await db.from("profiles").upsert({ id: uid, name: "Dueño Migrado", role: "colaborador", vendor_id: v.id });
  if (pe) throw pe;
  await new Promise((r) => setTimeout(r, 62_000)); // catalogue refresh (60 s TTL)
  await page.goto(base + "/admin"); // first request after the TTL reloads the catalogue
  const p = await (await b.newContext()).newPage();
  const r = await p.goto(`${base}/producto/${OSLUG}`);
  ok(r.status() === 200, "offer written straight to the database is live after the refresh");
  await page.goto(base + "/admin/ofertas");
  ok((await page.content()).includes(`Oferta migrada ${N}`), "and listed in Admin › Ofertas (catalogue reloaded from the database)");
  await p.getByRole("button", { name: "Comprar ahora" }).click();
  await p.waitForURL("**/finalizar-pedido", { waitUntil: "commit" });
  await p.fill("#name", "Venta Migrado"); await p.fill("#email", `venta${N}@example.com`);
  await p.locator("input[type=checkbox][required]").check();
  await p.getByRole("button", { name: /Pagar/ }).click();
  await p.waitForURL("**/pedido-confirmado**", { timeout: 15000 });
  await page.goto(base + "/admin/emails");
  const li = page.locator("[data-testid=outbox] li").filter({ hasText: "Nueva venta" }).filter({ hasText: OWNER });
  ok((await li.count()) >= 1, "new-sale e-mail addressed to the profile owner");
  const { data: vs } = await db.from("commerce_records").select("id, data").eq("kind", "voucher").eq("data->>offerId", String(o.id));
  for (const x of vs ?? []) { await db.from("commerce_records").delete().eq("kind", "voucher").eq("id", x.id); await db.from("commerce_records").delete().eq("kind", "order").eq("id", x.data.orderId); }
  await db.auth.admin.deleteUser(uid);
  await db.from("offers").delete().eq("id", o.id);
  await db.from("vendors").delete().eq("id", v.id);
});

await step("db: contact form → contact_messages", async () => {
  const p = await (await b.newContext()).newPage();
  await p.goto(base + "/contacto");
  await p.fill("#c-name", "DB Test"); await p.fill("#c-email", `contacto${N}@example.com`);
  await p.fill("#c-msg", `Mensaje de prueba ${N} para la base de datos.`);
  await p.getByRole("button", { name: "Enviar mensaje" }).click();
  await p.waitForSelector("text=Mensaje enviado");
  const { data } = await db.from("contact_messages").select("id").eq("email", `contacto${N}@example.com`);
  ok(data?.length === 1, "contact message stored");
  await db.from("contact_messages").delete().eq("email", `contacto${N}@example.com`);
});

await step("db: cleanup test partner", async () => {
  if (code) await db.from("commerce_records").delete().eq("kind", "voucher").eq("id", code);
  if (cpCode) await db.from("commerce_records").delete().eq("kind", "voucher").eq("id", cpCode);
  if (cpOrder) await db.from("commerce_records").delete().eq("kind", "order").eq("id", cpOrder);
  await db.from("commerce_records").delete().eq("kind", "coupon").eq("ref", CP);
  if (orderId) await db.from("commerce_records").delete().eq("kind", "order").eq("id", orderId);
  if (offerSlug) await db.from("offers").delete().eq("slug", offerSlug);
  if (vendorSlug) {
    const { data: v } = await db.from("vendors").select("id").eq("slug", vendorSlug).maybeSingle();
    if (v) { await db.from("profiles").update({ vendor_id: null }).eq("vendor_id", v.id); await db.from("vendors").delete().eq("id", v.id); }
  }
  const { data: list } = await db.auth.admin.listUsers({ perPage: 1000 });
  for (const u of list.users.filter((x) => x.email === EMAIL)) await db.auth.admin.deleteUser(u.id);
  await db.from("partner_records").delete().eq("data->>email", EMAIL);
  if (vendorSlug) await db.from("partner_records").delete().eq("kind", "offer").eq("data->>vendorSlug", vendorSlug);
  await db.from("partner_records").delete().eq("kind", "activity").ilike("data->>target", `%${N}%`);
  ok(true, "test partner removed");
});

await b.close();
