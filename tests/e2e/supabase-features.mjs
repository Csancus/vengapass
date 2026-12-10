// Database mode: features that used to be demo-only, against the Supabase TEST project.
//   bash tests/e2e/build.sh db && bash tests/e2e/run.sh supabase-features
// Business details (vendors row, public page, admin-only fields, RLS), offer photo upload (Storage bucket "media"),
// sold counter (increment_offer_sold), refund (order + vouchers reembolsado, redeemed/expired blocked), team invite /
// remove (profiles.role + vendor_id), profile (name, city, marketing consent + suppression), favourites (favorites table).
// Cleans up everything it created.
import {
  N, ok, step, db, b, base, sleep, anonClient, ensureUser, linkLogin, adminPage, hashedToken, outboxItems, outboxLink, applyPartner, approvePartner,
  signContract, buy, voucherRow, orderRow, patchCommerce, cleanupVendor, cleanupActivity, deleteUsers, ADMIN,
} from "./db-helpers.mjs";

const EMAIL = `socio-f${N}@ejemplo-test.es`, COMPANY = `Bar Funciones DB ${N}`, OFFER = `Menú con foto DB ${N}`;
const STAFF = `empleado-f${N}@ejemplo-test.es`, OTHER_STAFF = `ajeno-f${N}@ejemplo-test.es`, C1 = `perfil-f${N}@ejemplo-test.es`;
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");
let admin, partner, vendorSlug, vendorId, offer, photoUrl;
const orders = [];
const track = (r) => { orders.push(r.orderId); return r; };
const vendorRow = async () => (await db.from("vendors").select("*").eq("slug", vendorSlug).single()).data;
const profileOf = async (email) => {
  const { data } = await db.auth.admin.listUsers({ perPage: 1000 });
  const id = data.users.find((u) => u.email === email)?.id;
  return id ? (await db.from("profiles").select("id, name, city, role, vendor_id, marketing_opt_in").eq("id", id).maybeSingle()).data : null;
};
const sessionOf = async (email) => {
  const s = anonClient();
  const { error } = await s.auth.verifyOtp({ token_hash: await hashedToken(email), type: "magiclink" });
  if (error) throw error;
  return s;
};
const waitFor = async (f, ms = 10000) => { for (let t = 0; t < ms; t += 400) { const r = await f(); if (r) return r; await sleep(400); } return f(); };

await step("setup: partner signs up (vendor in the database)", async () => {
  ({ page: admin } = await adminPage());
  await applyPartner(EMAIL, COMPANY);
  await signContract(await approvePartner(admin, EMAIL, COMPANY));
  const { data: v } = await db.from("vendors").select("id, slug").eq("name", COMPANY).single();
  vendorSlug = v.slug; vendorId = v.id;
  partner = await linkLogin(EMAIL);
  ok(new URL(partner.url()).pathname === "/panel", `partner logged in (${vendorSlug})`);
});

// ---------------------------------------------------------------- business details

await step("Mi negocio: details saved to the vendors row and the public page", async () => {
  await partner.goto(base + "/panel/negocio");
  ok(await partner.locator("#bz-name").getAttribute("readonly") !== null && (await partner.locator("input[name=name]").count()) === 0, "trade name is read-only (admin changes it)");
  await partner.fill("#bz-description", `Terraza con vistas y cocina canaria de temporada ${N}.`);
  await partner.fill("#bz-address", "Avenida del Mar 12, 38660 Adeje");
  await partner.selectOption("#bz-zone", "los-cristianos");
  await partner.fill("#bz-phone", "+34 922 000 111");
  await partner.fill("#bz-web", `bar${N}.example.com`);
  await partner.fill("#bz-instagram", `@bar${N}`);
  await partner.fill("#bz-hours", "L–D 12:00–23:00");
  await partner.fill("#bz-languages", "Español, English, Deutsch");
  await partner.getByRole("button", { name: "Guardar", exact: true }).click();
  await partner.waitForSelector("text=Datos guardados");
  const v = await vendorRow();
  ok(v.description.includes(String(N)) && v.address.startsWith("Avenida del Mar") && v.zone === "los-cristianos" && v.phone === "+34 922 000 111" && v.hours === "L–D 12:00–23:00", "vendors row: description, address, zone, phone, hours");
  ok(v.web === `https://bar${N}.example.com` && v.instagram === `@bar${N}` && JSON.stringify(v.languages) === JSON.stringify(["Español", "English", "Deutsch"]), "web gets https://, instagram handle, languages array");
  ok(v.name === COMPANY && v.status === "activo" && Number(v.commission) === 30, "name, status and commission untouched");
  const pub = await (await b.newContext()).newPage();
  await pub.goto(`${base}/vendors/${vendorSlug}`);
  ok((await pub.locator("main").textContent()).includes(`cocina canaria de temporada ${N}`), "public business page shows the new description");
  await pub.context().close();
});

await step("Mi negocio: validation, nothing changed, admin-only change request", async () => {
  await partner.goto(base + "/panel/negocio");
  await partner.fill("#bz-phone", "abc");
  await partner.getByRole("button", { name: "Guardar", exact: true }).click();
  await partner.waitForSelector("text=El teléfono no es válido.");
  ok((await vendorRow()).phone === "+34 922 000 111" && (await partner.inputValue("#bz-phone")) === "abc", "invalid phone refused, typed value kept, row unchanged");
  await partner.goto(base + "/panel/negocio");
  await partner.getByRole("button", { name: "Guardar", exact: true }).click();
  await partner.waitForSelector("text=No has cambiado nada.");
  ok(true, "saving without changes is refused");
  await partner.fill("#bz-request", `Cambiar la razón social a Bar Funciones ${N} S.L.`);
  await partner.getByRole("button", { name: "Enviar solicitud" }).click();
  await partner.waitForSelector("text=Solicitud enviada");
  ok((await (await outboxItems(admin, `Cambio de datos solicitado: ${COMPANY}`)).count()) === 1, "change request e-mailed to the admin");
});

await step("RLS: the partner's own session cannot change commission / status / offers", async () => {
  const s = await sessionOf(EMAIL);
  await s.from("vendors").update({ commission: 0, status: "activo", description: "hack" }).eq("id", vendorId);
  const v = await vendorRow();
  ok(Number(v.commission) === 30 && v.description !== "hack", "vendors: no direct update through the API");
  const ins = await s.from("offers").insert({ slug: `hack-${N}`, vendor_id: vendorId, category: "restaurantes", title: "x", short_title: "x", price: 1, original_price: 2, status: "publicada" });
  ok(!!ins.error && !(await db.from("offers").select("id").eq("slug", `hack-${N}`).maybeSingle()).data, "offers: no direct insert (moderation cannot be skipped)");
});

// ---------------------------------------------------------------- offer photo upload

await step("offer editor: photo upload to Storage (validated) → published offer image", async () => {
  await partner.goto(base + "/panel/ofertas/nueva");
  const up = partner.locator("input[aria-label='Subir fotos']");
  await up.setInputFiles({ name: "falsa.png", mimeType: "image/png", buffer: Buffer.from("esto no es una imagen") });
  await partner.waitForSelector("text=El archivo no es una imagen válida.");
  ok(true, "a non-image named .png is refused");
  await up.setInputFiles({ name: "notas.txt", mimeType: "text/plain", buffer: Buffer.from("hola") });
  await partner.waitForSelector("text=Formato no admitido");
  ok(true, "wrong type refused");
  await up.setInputFiles({ name: "foto.png", mimeType: "image/png", buffer: PNG });
  photoUrl = await waitFor(async () => { const x = (await partner.locator("input[name=images]").first().inputValue().catch(() => "")); return x.includes("/storage/v1/object/public/media/") ? x : null; });
  ok(!!photoUrl && photoUrl.includes(`/media/offers/${vendorSlug}/`) && photoUrl.endsWith(".png"), "public URL offers/<vendor>/<random>.png added to the gallery");
  const { data: files } = await db.storage.from("media").list(`offers/${vendorSlug}`);
  ok(files?.length === 1, "one object in the bucket");
  const r = await partner.request.get(photoUrl);
  ok(r.status() === 200 && (r.headers()["content-type"] ?? "").includes("image/png"), "public URL serves the image");
  await partner.fill("input[name=title]", OFFER);
  await partner.fill("textarea[name=summary]", "Menú de tres platos con bebida en la terraza.");
  await partner.fill("input[name=originalPrice]", "40"); await partner.fill("input[name=price]", "30");
  await partner.getByRole("button", { name: "Enviar a revisión" }).click();
  await partner.waitForURL("**/panel/ofertas");
  await admin.goto(base + "/admin/ofertas");
  await admin.locator("li").filter({ hasText: OFFER }).getByRole("button", { name: "Publicar" }).click();
  offer = await waitFor(async () => (await db.from("offers").select("id, slug, images, sold").eq("title", OFFER).maybeSingle()).data);
  ok(offer?.images?.[0] === photoUrl && offer.sold === 0, "offers row: images[0] = uploaded photo, sold 0");
  const pub = await (await b.newContext()).newPage();
  await pub.goto(`${base}/producto/${offer.slug}`);
  const src = await pub.locator("main img").first().getAttribute("src");
  ok(decodeURIComponent(src ?? "").includes(photoUrl), "product page uses the uploaded photo");
  ok((await pub.request.get(base + src)).status() === 200, "next/image accepts the Supabase Storage host (remotePatterns)");
  await pub.context().close();
});

// ---------------------------------------------------------------- sold counter + refund

let o1, o2, o3;
await step("sold counter: +1 per issued voucher (increment_offer_sold)", async () => {
  o1 = track(await buy(offer.slug, { email: C1 }));
  ok((await db.from("offers").select("sold").eq("id", offer.id).single()).data.sold === 1, "offers.sold 1 after the first paid order");
  o2 = track(await buy(offer.slug, { email: `otro-f${N}@ejemplo-test.es` }));
  o3 = track(await buy(offer.slug, { email: `tercero-f${N}@ejemplo-test.es` }));
  ok((await db.from("offers").select("sold").eq("id", offer.id).single()).data.sold === 3, "offers.sold 3 after three orders");
  await partner.goto(base + "/panel/ofertas");
  ok((await partner.locator("tr", { hasText: OFFER }).locator("td", { hasText: /^3$/ }).count()) === 1, "Panel › Mis ofertas shows 3 sold (in-memory catalogue in sync)");
});

const refundIn = async (orderId) => {
  await admin.goto(`${base}/admin/pedidos?q=${orderId}`);
  const row = admin.locator("tr", { hasText: orderId });
  await row.getByRole("button", { name: "Reembolsar" }).click();
  await row.locator("textarea").fill(`Prueba ${N}`);
  await row.getByRole("button", { name: "Confirmar" }).click();
  await admin.waitForTimeout(2000);
};

await step("refund: order + vouchers reembolsado, not redeemable, customer e-mailed", async () => {
  await refundIn(o1.orderId);
  const o = await orderRow(o1.orderId), v = await voucherRow(o1.code);
  ok(o.status === "reembolsado" && o.data.refundedBy === ADMIN && o.data.refundReason === `Prueba ${N}` && !!o.data.refundedAt && !o.data.stripeRefundId, "order row reembolsado (who, why, no Stripe without keys)");
  ok(v.status === "reembolsado" && v.data.status === "reembolsado" && !!v.data.refundedAt, "voucher row reembolsado");
  ok((await (await outboxItems(admin, `Reembolso de tu pedido ${o1.orderId}`)).filter({ hasText: C1 }).count()) === 1, "refund e-mail to the customer");
  await admin.goto(`${base}/admin/pedidos?q=${o1.orderId}`);
  ok((await admin.locator("tr", { hasText: o1.orderId }).getByRole("button", { name: "Reembolsar" }).count()) === 0, "no second refund button");
  await partner.goto(base + "/panel/canjear");
  await partner.fill('input[aria-label="Código del bono"]', o1.code);
  await partner.keyboard.press("Enter");
  await partner.waitForSelector("text=/reembolsado/i");
  ok((await partner.getByRole("button", { name: "Canjear ahora" }).count()) === 0, "refunded voucher cannot be redeemed");
  const { data: act } = await db.from("partner_records").select("status").eq("kind", "activity").eq("status", "pedido.reembolsar").ilike("data->>target", `%${o1.orderId}%`);
  ok(act?.length === 1, "activity: pedido.reembolsar");
});

await step("refund blocked for a redeemed or an expired voucher; refunds never reach the payout", async () => {
  await partner.goto(base + "/panel/canjear");
  await partner.fill('input[aria-label="Código del bono"]', o2.code);
  await partner.keyboard.press("Enter");
  await partner.waitForSelector("text=Bono válido");
  await partner.getByRole("button", { name: "Canjear ahora" }).click();
  await partner.waitForSelector("text=/Ya canjeado/");
  await refundIn(o2.orderId);
  ok((await orderRow(o2.orderId)).status === "pagado" && (await voucherRow(o2.code)).status === "canjeado", "order with a redeemed voucher: not refunded");
  await patchCommerce("voucher", o3.code, { expiresAt: new Date(Date.now() - 86400000).toISOString() });
  await refundIn(o3.orderId);
  ok((await orderRow(o3.orderId)).status === "pagado" && (await voucherRow(o3.code)).status === "activo", "order with an expired voucher: not refunded");
  const csv = await (await partner.request.get(base + "/panel/pagos/csv?tipo=lineas")).text();
  ok(csv.includes(o2.orderId) && !csv.includes(o1.orderId), "payout lines: the redeemed voucher counts, the refunded one does not");
});

// ---------------------------------------------------------------- team

await step("team: invite an employee (new account, role empleado, own vendor)", async () => {
  await partner.goto(base + "/panel/equipo");
  await partner.fill("#inv-name", `Recepción ${N}`);
  await partner.fill("#inv-email", STAFF.toUpperCase());
  await partner.getByRole("button", { name: "Enviar invitación" }).click();
  await partner.waitForSelector(`text=Invitación enviada a ${STAFF}`);
  const p = await profileOf(STAFF);
  ok(p?.role === "empleado" && p.vendor_id === vendorId && p.name === `Recepción ${N}`, "profiles row: empleado of this business");
  const link = await outboxLink(admin, `${COMPANY} te ha invitado`, STAFF);
  ok(link.includes("/acceder?next=%2Fpanel%2Fcanjear"), "invite e-mail with the login link to /acceder");
  await partner.goto(base + "/panel/equipo");
  ok((await partner.locator("tr", { hasText: STAFF }).locator("text=Empleado del negocio").count()) === 1, "team list shows the employee");
  const staff = await linkLogin(STAFF);
  ok(new URL(staff.url()).pathname === "/panel/canjear", "employee logs in → /panel/canjear");
  for (const path of ["/panel/equipo", "/panel/negocio", "/panel"]) {
    await staff.goto(base + path);
    ok(new URL(staff.url()).pathname === "/panel/canjear", `employee ${path} → /panel/canjear`);
  }
  await staff.context().close();
});

await step("team: refusals (already in the team, staff account, employee of another business)", async () => {
  const invite = async (email) => {
    await partner.goto(base + "/panel/equipo");
    await partner.fill("#inv-name", "Otra Persona"); await partner.fill("#inv-email", email);
    await partner.getByRole("button", { name: "Enviar invitación" }).click();
    await partner.waitForSelector("form [role=alert]");
    return partner.locator("form [role=alert]").textContent();
  };
  ok((await invite(STAFF)).includes("ya está en tu equipo"), "same employee twice refused");
  ok((await invite(ADMIN)).includes("otra cuenta profesional") && (await profileOf(ADMIN)).role === "admin", "admin account cannot be invited (role unchanged)");
  const { data: other } = await db.from("vendors").select("id").neq("id", vendorId).eq("status", "activo").limit(1).single();
  await ensureUser(OTHER_STAFF, { name: "Ajeno", role: "empleado", vendor_id: other.id });
  ok((await invite(OTHER_STAFF)).includes("empleada de otro negocio") && (await profileOf(OTHER_STAFF)).vendor_id === other.id, "employee of another business refused (not moved)");
  await partner.goto(base + "/panel/equipo");
  ok((await partner.locator("tr", { hasText: OTHER_STAFF }).count()) === 0, "another business's employee is not listed");
});

await step("team: remove an employee → cliente, no business, no panel", async () => {
  await partner.goto(base + "/panel/equipo");
  await partner.locator("tr", { hasText: STAFF }).getByRole("button", { name: "Quitar" }).click();
  await partner.waitForTimeout(2000);
  const p = await profileOf(STAFF);
  ok(p.role === "cliente" && p.vendor_id === null, "profiles row: cliente, vendor_id null");
  const staff = await linkLogin(STAFF);
  await staff.goto(base + "/panel/canjear");
  ok(new URL(staff.url()).pathname === "/mi-cuenta", "removed employee no longer reaches the panel");
  await staff.context().close();
  const { data } = await db.from("partner_records").select("status").eq("kind", "activity").in("status", ["equipo.invitar", "equipo.quitar", "negocio.datos", "negocio.cambio_solicitado"]).ilike("data->>target", `%${vendorSlug}%`);
  ok(new Set((data ?? []).map((r) => r.status)).size === 4, "activity: equipo.invitar, equipo.quitar, negocio.datos, negocio.cambio_solicitado");
});

// ---------------------------------------------------------------- profile + marketing consent

await step("profile: name, town and marketing consent saved to profiles; opt-in lifts an unsubscribe", async () => {
  await ensureUser(C1, { name: `Perfil ${N}`, marketing: false });
  await db.from("email_suppressions").upsert({ email: C1, reason: "unsubscribe" });
  const c = await linkLogin(C1, "/mi-cuenta/perfil");
  await c.fill("#pf-name", "");
  await c.fill("#pf-name", "X");
  await c.getByRole("button", { name: "Guardar cambios" }).click();
  await c.waitForSelector("text=Escribe tu nombre");
  ok((await profileOf(C1)).name === `Perfil ${N}`, "too-short name refused");
  await c.fill("#pf-name", `Perfil Nuevo ${N}`);
  await c.fill("#pf-city", "Arona");
  await c.locator("input[name=marketing]").check();
  await c.getByRole("button", { name: "Guardar cambios" }).click();
  await c.waitForSelector("text=Perfil actualizado");
  let p = await profileOf(C1);
  ok(p.name === `Perfil Nuevo ${N}` && p.city === "Arona" && p.marketing_opt_in === true && p.role === "cliente", "profiles row: name, city, marketing_opt_in true");
  ok(!(await db.from("email_suppressions").select("email").eq("email", C1).maybeSingle()).data, "fresh opt-in removed the unsubscribe suppression");
  await c.reload();
  ok((await c.inputValue("#pf-name")) === `Perfil Nuevo ${N}` && (await c.locator("input[name=marketing]").isChecked()), "form shows the stored values");
  const consent = async () => {
    await admin.goto(base + "/admin/emails");
    await admin.getByRole("tab", { name: "Clientes" }).click();
    await admin.fill('input[aria-label="Buscar contacto"]', C1);
    return admin.locator("ul li label").filter({ hasText: C1 }).locator("span.chip", { hasText: /^acepta$/ }).count();
  };
  ok((await consent()) === 1, "Admin › Emails: the customer now counts as opted in (acepta)");
  await c.locator("input[name=marketing]").uncheck();
  await c.getByRole("button", { name: "Guardar cambios" }).click();
  await c.waitForSelector("text=Perfil actualizado");
  p = await profileOf(C1);
  ok(p.marketing_opt_in === false && (await consent()) === 0, "consent withdrawn: marketing_opt_in false, no longer 'acepta' in Admin › Emails");
  await db.from("email_suppressions").upsert({ email: C1, reason: "bounce" });
  await c.locator("input[name=marketing]").check();
  await c.getByRole("button", { name: "Guardar cambios" }).click();
  await c.waitForSelector("text=Perfil actualizado");
  ok((await db.from("email_suppressions").select("reason").eq("email", C1).maybeSingle()).data?.reason === "bounce", "a bounce suppression stays");
  await c.context().close();
});

// ---------------------------------------------------------------- favourites

await step("favourites: localStorage merged into the account on login, then the table is the truth", async () => {
  const uid = (await profileOf(C1)).id;
  await db.from("favorites").delete().eq("user_id", uid);
  const { data: other } = await db.from("offers").select("id, slug").eq("status", "publicada").neq("id", offer.id).limit(1).single();
  const p = await (await b.newContext()).newPage();
  await p.goto(`${base}/producto/${offer.slug}`);
  const heart = p.locator("button:has(span)", { hasText: "Guardar en favoritos" }).first();
  await heart.click();
  await p.waitForTimeout(500);
  ok((await db.from("favorites").select("offer_id").eq("user_id", uid)).data.length === 0, "anonymous favourite stays in the browser only");
  await p.goto(`${base}/auth/confirm?token_hash=${await hashedToken(C1)}&type=magiclink&next=${encodeURIComponent("/favoritos")}`);
  const merged = await waitFor(async () => { const { data } = await db.from("favorites").select("offer_id").eq("user_id", uid); return data.length === 1 ? data : null; });
  ok(merged?.[0]?.offer_id === offer.id, "login: the local favourite is merged into the favorites table");
  await db.from("favorites").insert({ user_id: uid, offer_id: other.id });
  await p.goto(base + "/favoritos");
  await p.waitForTimeout(1500);
  ok((await p.locator("article").count()) === 2, "a favourite saved on another device shows up");
  await p.goto(`${base}/producto/${offer.slug}`);
  await p.locator("button:has(span)", { hasText: "Quitar de favoritos" }).first().click();
  const gone = await waitFor(async () => { const { data } = await db.from("favorites").select("offer_id").eq("user_id", uid); return data.length === 1 ? data : null; });
  ok(gone?.[0]?.offer_id === other.id, "removing writes through to the table");
  await p.goto(base + "/favoritos");
  await p.waitForTimeout(1500);
  ok((await p.locator("article").count()) === 1, "after a reload the removed one does not come back");
  await p.goto(base + "/mi-cuenta");
  await p.getByRole("button", { name: "Cerrar sesión" }).click();
  await p.waitForURL((u) => u.pathname === "/", { waitUntil: "commit" });
  await p.goto(base + "/favoritos");
  await p.waitForTimeout(1500);
  ok((await p.locator("article").count()) === 0, "after logout the account's favourites leave the browser");
  await p.context().close();
  const q = await (await b.newContext()).newPage();
  await q.goto(`${base}/auth/confirm?token_hash=${await hashedToken(C1)}&type=magiclink&next=${encodeURIComponent("/favoritos")}`);
  await q.waitForTimeout(2500);
  ok((await q.locator("article").count()) === 1, "another browser: favourites come from the account");
  await q.context().close();
});

await step("cleanup", async () => {
  const { data: files } = await db.storage.from("media").list(`offers/${vendorSlug}`);
  if (files?.length) await db.storage.from("media").remove(files.map((f) => `offers/${vendorSlug}/${f.name}`));
  await db.from("commerce_records").delete().eq("kind", "voucher").in("ref", orders);
  await db.from("commerce_records").delete().eq("kind", "order").in("id", orders);
  await db.from("email_suppressions").delete().eq("email", C1);
  await cleanupVendor(vendorSlug, [EMAIL, STAFF, OTHER_STAFF, C1]);
  await cleanupActivity(String(N));
  const { data: left } = await db.storage.from("media").list(`offers/${vendorSlug}`);
  const { data: vend } = await db.from("vendors").select("id").eq("name", COMPANY);
  ok(!left?.length && !vend?.length && !(await profileOf(C1)) && !(await profileOf(STAFF)), "test partner, photos, accounts and orders removed");
});

await sleep(100);
await b.close();
