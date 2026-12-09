// Database mode: review request after redemption + real ratings, against the Supabase TEST project.
//   bash tests/e2e/build.sh db && bash tests/e2e/run.sh supabase-reviews
// redeem → daily cron (a day later) → one email logged in email_log (kind resena) → signed review form →
// voucher_reviews row → rating on the product page / JSON-LD → second submit refused → partner panel →
// admin hides it. Also: suppressed buyers are never asked, demo ratings never show in database mode, RLS.
import { N, ok, step, db, b, base, sleep, anonClient, ensureUser, linkLogin, adminPage, outboxItems, outboxLink, buy, voucherRow, patchCommerce, deleteUsers, soldOf, restoreSold } from "./db-helpers.mjs";

const B1 = `resena${N}@ejemplo-test.es`, B2 = `baja${N}@ejemplo-test.es`, PT = `socio-r${N}@ejemplo-test.es`;
const COMMENT = `Una ruta preciosa y el guía muy atento (${N}).`;
let admin, pt, offer, vendor, sold0, r1, r2, link, before = 0;
const mine = { orders: [], vouchers: [] };
const cron = async () => (await (await b.newContext()).request.get(base + "/api/cron/expire-vouchers", { headers: { Authorization: "Bearer testcron" } })).json();
const logRows = async (email) => (await db.from("email_log").select("id, kind, status, lang, subject").eq("to_email", email)).data ?? [];
const ldRating = async (page) => {
  for (const s of await page.locator('script[type="application/ld+json"]').allTextContents()) {
    const j = JSON.parse(s);
    if (["Product", "LocalBusiness", "Restaurant"].includes(j["@type"])) return j.aggregateRating ?? null;
  }
  return null;
};
const headText = async (page) => (await page.locator("main h1").first().locator("xpath=preceding-sibling::div[1]").textContent()) ?? "";

await step("setup: table, accounts, offer", async () => {
  const t = await db.from("voucher_reviews").select("id").limit(1);
  ok(!t.error, "voucher_reviews table exists in the TEST project" + (t.error ? `: ${t.error.message}` : ""));
  ({ page: admin } = await adminPage());
  const { data } = await db.from("offers").select("id, slug, title, short_title, demo, vendors(id, slug, name, status, demo)").eq("status", "publicada").eq("demo", false).gte("validity_days", 30).order("id");
  const rows = data.filter((x) => x.vendors?.status === "activo" && !x.vendors.demo);
  offer = rows[1] ?? rows[0]; vendor = offer.vendors;
  sold0 = await soldOf(offer.id);
  const { count } = await db.from("voucher_reviews").select("id", { count: "exact" }).eq("offer_id", offer.id).eq("hidden", false);
  before = count ?? 0;
  await ensureUser(PT, { name: `Socio ${N}`, role: "colaborador", vendor_id: vendor.id });
  pt = await linkLogin(PT);
  ok(new URL(pt.url()).pathname === "/panel", `partner of ${vendor.slug} logged in; offer ${offer.id} has ${before} reviews`);
});

await step("database mode: no stars without real reviews (demo ratings ignored)", async () => {
  const { data: demo } = await db.from("offers").select("slug, rating, reviews").eq("status", "publicada").eq("demo", true).gt("reviews", 0).limit(1).maybeSingle();
  const q = await (await b.newContext()).newPage();
  if (demo) {
    await q.goto(`${base}/producto/${demo.slug}`);
    const h = await headText(q);
    ok(h.includes("Nuevo") && !h.includes(Number(demo.rating).toFixed(1)), `demo offer with rating column ${demo.rating} (${demo.reviews}) shows no stars`);
    ok((await ldRating(q)) === null, "demo offer: no aggregateRating");
  }
  if (before === 0) {
    await q.goto(`${base}/producto/${offer.slug}`);
    ok((await headText(q)).includes("Nuevo"), "offer without reviews: no stars");
    ok((await ldRating(q)) === null, "offer without reviews: no aggregateRating in JSON-LD");
  }
  await q.context().close();
});

await step("buy + redeem two vouchers", async () => {
  r1 = await buy(offer.slug, { name: `Rita ${N}`, email: B1 });
  r2 = await buy(offer.slug, { name: `Bruno ${N}`, email: B2 });
  for (const r of [r1, r2]) { mine.orders.push(r.orderId); mine.vouchers.push(r.code); await r.page.context().close(); }
  for (const r of [r1, r2]) {
    await pt.goto(base + "/panel/canjear");
    await pt.fill('input[aria-label="Código del bono"]', r.code);
    await pt.keyboard.press("Enter");
    await pt.waitForSelector("text=Bono válido");
    await pt.getByRole("button", { name: "Canjear ahora" }).click();
    await pt.waitForSelector("text=/Ya canjeado/");
  }
  ok((await voucherRow(r1.code)).status === "canjeado" && (await voucherRow(r2.code)).status === "canjeado", "both vouchers canjeado");
});

await step("cron: not before a day, then one email (suppressed buyer skipped)", async () => {
  await cron();
  ok(!(await voucherRow(r1.code)).data.reviewRequestedAt && (await logRows(B1)).length === 0, "redeemed today → no review request yet");
  const ago = new Date(Date.now() - 2 * 86400000).toISOString();
  await patchCommerce("voucher", r1.code, { redeemedAt: ago });
  await patchCommerce("voucher", r2.code, { redeemedAt: ago });
  await db.from("email_suppressions").upsert({ email: B2, reason: "unsubscribe" });
  const j = await cron();
  ok(j.ok && j.reviewRequested >= 1 && j.reviewSkipped >= 1, "cron: " + JSON.stringify({ reviewRequested: j.reviewRequested, reviewSkipped: j.reviewSkipped }));
  const v1 = await voucherRow(r1.code), v2 = await voucherRow(r2.code);
  ok(!!v1.data.reviewRequestedAt && !v1.data.reviewRequestSkipped, "voucher 1: reviewRequestedAt");
  ok(!!v2.data.reviewRequestedAt && v2.data.reviewRequestSkipped === "suppressed", "voucher 2: skipped (suppressed)");
  const rows = await logRows(B1);
  ok(rows.length === 1 && rows[0].kind === "resena" && rows[0].lang === "es" && rows[0].subject === `¿Qué tal en ${vendor.name}?`, "email_log: one row, kind resena, es, subject " + JSON.stringify(rows.map((r) => [r.kind, r.status, r.subject])));
  ok((await logRows(B2)).length === 0, "suppressed buyer: nothing sent or logged");
  ok((await (await outboxItems(admin, `¿Qué tal en ${vendor.name}?`)).filter({ hasText: B1 }).count()) === 1, "review email in the outbox");
  link = await outboxLink(admin, B1, "¿Qué tal en");
  ok(/\/feedback\?bono=VP-.+&e=\d+&t=/.test(link), "signed review link");
  await cron();
  ok((await logRows(B1)).length === 1 && (await voucherRow(r1.code)).data.reviewRequestedAt === v1.data.reviewRequestedAt, "second cron run: still one email");
  ok((await (await outboxItems(admin, `¿Qué tal en ${vendor.name}?`)).filter({ hasText: B1 }).count()) === 1, "no second email in the outbox");
});

await step("review form → voucher_reviews; second submit refused", async () => {
  const a = await (await b.newContext()).newPage(), c = await (await b.newContext()).newPage();
  await a.goto(link + "&r=4");
  await c.goto(link);
  ok((await a.getByTestId("voucher-review-form").count()) === 1 && (await c.getByTestId("voucher-review-form").count()) === 1, "form opens from the email link");
  await a.goto(link.replace(/t=[^&]+/, "t=" + "B".repeat(32)));
  ok((await a.locator("[data-review-state=invalid]").count()) === 1, "tampered token → invalid");
  await a.goto(link + "&r=4");
  await a.fill("#rv-comment", COMMENT);
  await a.getByRole("button", { name: "Enviar opinión" }).click();
  await a.waitForSelector("text=¡Gracias por tu opinión!");
  const { data: rows } = await db.from("voucher_reviews").select("*").eq("voucher_code", r1.code);
  ok(rows.length === 1 && rows[0].rating === 4 && rows[0].comment === COMMENT && Number(rows[0].offer_id) === offer.id && rows[0].vendor_slug === vendor.slug && rows[0].order_id === r1.orderId && rows[0].name === "Rita", "voucher_reviews row (rating, comment, offer, vendor, order, first name)");
  await c.getByRole("radio", { name: "1 de 5 estrellas" }).click();
  await c.getByRole("button", { name: "Enviar opinión" }).click();
  await c.waitForSelector("[data-review-state=reviewed]");
  const { data: again } = await db.from("voucher_reviews").select("rating").eq("voucher_code", r1.code);
  ok(again.length === 1 && again[0].rating === 4, "second submit refused, the first review stays");
  await a.goto(link);
  ok((await a.locator("[data-review-state=reviewed]").count()) === 1, "link is single-use");
  await a.context().close(); await c.context().close();
});

await step("real rating on the product and vendor pages, partner panel", async () => {
  const q = await (await b.newContext()).newPage();
  await q.goto(`${base}/producto/${offer.slug}`);
  const ld = await ldRating(q);
  ok(ld && Number(ld.reviewCount) === before + 1, `product JSON-LD aggregateRating (${JSON.stringify(ld)})`);
  if (before === 0) ok((await headText(q)).includes("4.0") && (await headText(q)).includes("(1)"), "product page: 4.0 (1)");
  await q.goto(`${base}/vendors/${vendor.slug}`);
  ok((await q.locator(`text=${COMMENT}`).count()) === 1, "vendor page lists the comment");
  ok(!!(await ldRating(q)), "vendor JSON-LD aggregateRating");
  await q.context().close();
  await pt.goto(base + "/panel/opiniones");
  ok((await pt.locator("main").textContent()).includes(COMMENT), "partner sees it in Panel › Opiniones");
});

await step("admin hides the review", async () => {
  await admin.goto(base + "/admin/opiniones");
  const card = admin.locator(`[data-review="${r1.code}"]`);
  await card.getByRole("button", { name: "Ocultar" }).click();
  await admin.locator(`[data-review="${r1.code}"]`).getByRole("button", { name: "Mostrar" }).waitFor();
  const { data } = await db.from("voucher_reviews").select("hidden, hidden_by").eq("voucher_code", r1.code).single();
  ok(data.hidden && data.hidden_by === "e2e-admin@vengapass.test", "hidden in the database (by whom)");
  const q = await (await b.newContext()).newPage();
  await q.goto(`${base}/producto/${offer.slug}`);
  if (before === 0) ok((await headText(q)).includes("Nuevo") && (await ldRating(q)) === null, "hidden review: no stars, no aggregateRating");
  await q.context().close();
  await pt.goto(base + "/panel/opiniones");
  ok(!(await pt.locator("main").textContent()).includes(COMMENT), "hidden review gone from the partner panel");
});

await step("RLS: voucher_reviews is server-only", async () => {
  const r = await anonClient().from("voucher_reviews").select("id").limit(1);
  ok(!!r.error || r.data.length === 0, "anon reads no reviews");
  const w = await anonClient().from("voucher_reviews").insert({ voucher_code: `X${N}`, order_id: "x", offer_id: offer.id, vendor_slug: vendor.slug, rating: 5 });
  ok(!!w.error, "anon cannot insert");
});

await step("cleanup", async () => {
  await db.from("voucher_reviews").delete().in("voucher_code", mine.vouchers);
  await db.from("email_log").delete().in("to_email", [B1, B2]);
  await db.from("email_suppressions").delete().eq("email", B2);
  await db.from("commerce_records").delete().eq("kind", "voucher").in("id", mine.vouchers);
  await db.from("commerce_records").delete().eq("kind", "order").in("id", mine.orders);
  await db.from("partner_records").delete().eq("kind", "activity").ilike("data->>target", `%${r1?.code ?? "none"}%`);
  await deleteUsers([PT, B1, B2]);
  if (sold0 !== undefined) await restoreSold(offer.id, sold0);
  const { data } = await db.from("voucher_reviews").select("id").in("voucher_code", mine.vouchers);
  ok(!data?.length, "test reviews, vouchers, orders and accounts removed");
});

await sleep(100);
await b.close();
