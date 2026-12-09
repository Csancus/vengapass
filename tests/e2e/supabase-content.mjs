// Database mode: blog engine, admin e-mail campaigns + unsubscribe, user roles, against the Supabase TEST project.
//   bash tests/e2e/build.sh db && bash tests/e2e/run.sh supabase-content
// Asserts on blog_posts, email_campaigns, email_suppressions, profiles and the activity rows. Cleans up after itself.
import { N, ok, step, db, b, base, sleep, ensureUser, linkLogin, adminPage, buy, unsubToken, deleteUsers, cleanupActivity, soldOf, restoreSold } from "./db-helpers.mjs";

const today = () => new Date().toISOString().slice(0, 10);
const inDays = (d) => new Date(Date.now() + d * 86400000).toISOString().slice(0, 10);
const field = (p, label) => p.locator(`label:has-text("${label}") input`).first();
const toastText = (p, t) => p.waitForSelector(`text=${t}`, { timeout: 15000 });
let admin;

await step("setup: admin", async () => {
  ({ page: admin } = await adminPage());
  ok(new URL(admin.url()).pathname.startsWith("/admin"), "admin logged in by magic link");
});

// ---------------------------------------------------------------- blog
const TITLE = `Guía de prueba DB ${N}`, SLUG = `guia-de-prueba-db-${N}`, TITLE2 = `Guía editada DB ${N}`;
const EN_TITLE = `Test guide DB ${N}`, EN_SLUG = `test-guide-db-${N}`;
const BODY = `Texto de prueba para la base de datos ${N}. Tenerife tiene playas, montañas y una gastronomía muy variada que merece la pena descubrir con calma.`;
const postRow = async (lang, slug) => (await db.from("blog_posts").select("id, group_id, lang, slug, status, published_at, deleted_at, data").eq("lang", lang).eq("slug", slug).maybeSingle()).data;
const pub = await (await b.newContext()).newPage();
const status = async (path) => (await pub.goto(base + path)).status();
let postId, enId;

await step("blog: create + publish → blog_posts row, public page, list, RSS", async () => {
  await admin.goto(base + "/admin/blog/nuevo");
  await field(admin, "Título (H1)").fill(TITLE);
  await admin.locator("label:has-text('Entradilla') textarea").first().fill(`Entradilla de prueba ${N}.`);
  const ed = admin.locator(".ProseMirror");
  await ed.click(); await admin.keyboard.press("Control+End");
  await admin.keyboard.type(BODY);
  await admin.getByRole("button", { name: "Publicar", exact: true }).click();
  await admin.waitForURL(/\/admin\/blog\/post-/, { timeout: 15000 });
  const r = await postRow("es", SLUG);
  postId = r?.id;
  ok(r?.status === "publicado" && r.published_at === today() && !r.deleted_at && r.data.title === TITLE && r.data.html.includes(String(N)), `blog_posts row publicado (${postId})`);
  ok((await status(`/blog/${SLUG}`)) === 200 && (await pub.locator("h1").textContent()).includes(TITLE), "public post page");
  await pub.goto(base + "/blog");
  ok((await pub.locator(`text=${TITLE}`).count()) >= 1, "listed on /blog");
  ok((await (await pub.request.get(base + "/blog/rss.xml")).text()).includes(`<title>${TITLE}</title>`), "in the RSS feed");
});

await step("blog: duplicate slug refused", async () => {
  await admin.goto(base + "/admin/blog/nuevo");
  await field(admin, "Título (H1)").fill(TITLE);
  await admin.getByRole("button", { name: "Guardar borrador" }).click();
  await toastText(admin, "Ya existe un artículo con este slug");
  const { data } = await db.from("blog_posts").select("id").eq("lang", "es").eq("slug", SLUG);
  ok(data.length === 1, "no second row with the same slug");
});

await step("blog: edit → saved and live", async () => {
  await admin.goto(`${base}/admin/blog/${postId}`);
  await field(admin, "Título (H1)").fill(TITLE2);
  await admin.getByRole("button", { name: "Guardar cambios" }).click();
  await toastText(admin, "Guardado y publicado");
  const r = await postRow("es", SLUG);
  ok(r.data.title === TITLE2 && r.slug === SLUG, "title updated in the database, slug kept");
  await pub.goto(`${base}/blog/${SLUG}`);
  ok((await pub.locator("h1").textContent()).includes(TITLE2), "public page shows the edit");
});

await step("blog: EN translation linked (hreflang)", async () => {
  await admin.goto(base + "/admin/blog?lang=es");
  await admin.locator("tr").filter({ hasText: TITLE2 }).getByRole("link", { name: "+ EN" }).click();
  await admin.waitForURL("**/admin/blog/nuevo?de=*");
  await field(admin, "Título (H1)").fill(EN_TITLE);
  await admin.getByRole("button", { name: "Publicar", exact: true }).click();
  await admin.waitForURL(/\/admin\/blog\/post-/, { timeout: 15000 });
  const es = await postRow("es", SLUG), en = await postRow("en", EN_SLUG);
  enId = en?.id;
  ok(en?.status === "publicado" && en.group_id === es.group_id, "EN row in the same translation group");
  await pub.goto(`${base}/en/blog/${EN_SLUG}`);
  ok((await pub.locator('link[rel="alternate"][hreflang="es"]').getAttribute("href"))?.endsWith(`/blog/${SLUG}`), "EN page links the ES version (hreflang)");
});

await step("blog: schedule (future date) hides the post", async () => {
  await admin.goto(`${base}/admin/blog/${postId}`);
  await field(admin, "Fecha de publicación").fill(inDays(30));
  await admin.getByRole("button", { name: "Guardar cambios" }).click();
  await toastText(admin, "Guardado y publicado");
  ok((await postRow("es", SLUG)).published_at === inDays(30), "published_at in the future");
  ok((await status(`/blog/${SLUG}`)) === 404, "scheduled post → 404");
  ok(!(await (await pub.request.get(base + "/blog/rss.xml")).text()).includes(TITLE2), "not in the RSS feed");
  await admin.goto(base + "/admin/blog");
  ok((await admin.locator("tr").filter({ hasText: TITLE2 }).locator("text=programado").count()) === 1, "admin list: programado");
  await admin.goto(`${base}/admin/blog/${postId}`);
  await field(admin, "Fecha de publicación").fill(today());
  await admin.getByRole("button", { name: "Guardar cambios" }).click();
  await toastText(admin, "Guardado y publicado");
  ok((await status(`/blog/${SLUG}`)) === 200, "date back to today → live again");
});

await step("blog: unpublish / publish / soft delete / restore", async () => {
  const row = () => admin.locator("tr").filter({ hasText: TITLE2 });
  await admin.goto(base + "/admin/blog");
  await row().getByRole("button", { name: "Despublicar" }).click();
  await toastText(admin, "Despublicado");
  ok((await postRow("es", SLUG)).status === "borrador" && (await status(`/blog/${SLUG}`)) === 404, "unpublished: borrador, 404");
  await admin.goto(base + "/admin/blog");
  await row().getByRole("button", { name: "Publicar" }).click();
  await admin.waitForSelector('text="Publicado"', { timeout: 15000 }); // exact: not the "Despublicado" toast
  ok((await postRow("es", SLUG)).status === "publicado" && (await status(`/blog/${SLUG}`)) === 200, "published again from the list");
  await admin.goto(base + "/admin/blog");
  await row().getByRole("button", { name: "Borrar" }).click();
  await row().getByRole("button", { name: "¿Seguro?" }).click();
  await toastText(admin, "Enviado a la papelera");
  let r = await postRow("es", SLUG);
  ok(!!r.deleted_at && r.status === "borrador" && (await status(`/blog/${SLUG}`)) === 404, "soft deleted: deleted_at set, 404");
  await admin.goto(base + "/admin/blog");
  ok((await row().count()) === 0, "hidden from the list");
  await admin.goto(base + "/admin/blog?f=papelera");
  await row().getByRole("button", { name: "Restaurar" }).click();
  await toastText(admin, "Restaurado como borrador");
  r = await postRow("es", SLUG);
  ok(!r.deleted_at && r.status === "borrador", "restored as draft");
});

await step("blog: cleanup", async () => {
  await db.from("blog_posts").delete().in("id", [postId, enId].filter(Boolean));
  ok(!(await postRow("es", SLUG)) && !(await postRow("en", EN_SLUG)), "test posts removed");
});

// ---------------------------------------------------------------- e-mail campaigns + unsubscribe
const PARTNER = `negocio${N}@ejemplo-test.es`, OPT = `optin${N}@ejemplo-test.es`, NOC = `sinconsent${N}@ejemplo-test.es`;
const UNK = `nadie${N}@ejemplo-test.es`, GUEST = `invitado${N}@ejemplo-test.es`;
const SUBJ = `Campaña DB ${N}`;
const campaigns = async () => (await db.from("email_campaigns").select("*").like("subject", `%DB ${N}%`).order("at")).data ?? [];
const suppressed = async (e) => !!(await db.from("email_suppressions").select("email").eq("email", e).maybeSingle()).data;
const optIn = async (e) => (await db.from("profiles").select("marketing_opt_in").eq("id", (await db.auth.admin.listUsers({ perPage: 1000 })).data.users.find((u) => u.email === e).id).single()).data.marketing_opt_in;
let guestOrder, guestCode, boughtOffer, sold0;

async function send({ to, purpose = "comercial", subject = SUBJ }) {
  await admin.goto(base + "/admin/emails");
  await admin.getByRole("tab", { name: "Otras direcciones" }).click();
  await admin.fill("#manual-box", to.join(", "));
  await admin.selectOption("#purpose", purpose);
  await admin.fill("#subject", subject);
  await admin.fill("#body", `Hola {{nombre}}, mensaje de prueba ${N}.`);
  await admin.getByRole("button", { name: /^Enviar a \d+/ }).click();
  await admin.waitForSelector("text=/emails preparados/", { timeout: 20000 });
  return admin.locator("[role=status]").textContent();
}

await step("emails: audience from the database", async () => {
  const { data: vend } = await db.from("vendors").select("id, name").eq("status", "activo").limit(1).single();
  await ensureUser(PARTNER, { name: `Socio ${N}`, role: "colaborador", vendor_id: vend.id });
  await ensureUser(OPT, { name: `Acepta ${N}`, marketing: true });
  await ensureUser(NOC, { name: `NoAcepta ${N}`, marketing: false });
  const { data: o } = await db.from("offers").select("id, slug").eq("status", "publicada").order("id").limit(1).single();
  boughtOffer = o.id; sold0 = await soldOf(o.id);
  const r = await buy(o.slug, { name: "Invitado Test", email: GUEST, marketing: true });
  guestOrder = r.orderId; guestCode = r.code;
  await r.page.context().close();
  const { data: ord } = await db.from("commerce_records").select("data").eq("kind", "order").eq("id", guestOrder).single();
  ok(ord.data.marketing === true, "guest buyer's marketing consent stored on the order");
  await admin.goto(base + "/admin/emails");
  await admin.getByRole("tab", { name: "Clientes" }).click();
  await admin.fill('input[aria-label="Buscar contacto"]', `${N}@ejemplo-test.es`);
  const list = admin.locator("ul li label");
  ok((await list.filter({ hasText: OPT }).locator("span.chip", { hasText: /^acepta$/ }).count()) === 1, "opted-in customer listed (acepta)");
  await admin.getByRole("tab", { name: "Negocios" }).click();
  await admin.fill('input[aria-label="Buscar contacto"]', PARTNER);
  ok((await list.filter({ hasText: PARTNER }).count()) === 1, "partner account listed as business contact");
});

await step("emails: commercial send follows consent", async () => {
  const msg = await send({ to: [PARTNER, OPT, NOC, UNK, GUEST] });
  ok(msg.includes("3 emails preparados") && msg.includes(`${NOC} (sin consentimiento comercial)`) && msg.includes(`${UNK} (sin consentimiento comercial)`), "3 sent (partner, opted-in, guest opt-in), 2 skipped without consent");
  const c = (await campaigns()).at(-1);
  ok(c?.subject === SUBJ && c.purpose === "comercial" && c.recipients === 5 && c.sent === 3 && c.skipped === 2 && c.simulated === true && c.by === "E2E Admin", "email_campaigns row (5 / 3 / 2 skipped, simulated)");
  await admin.goto(base + "/admin/emails");
  ok((await admin.locator("tr").filter({ hasText: SUBJ }).count()) === 1, "campaign in 'Últimos envíos'");
});

await step("unsubscribe: /baja confirm, one-click POST, bad tokens", async () => {
  const q = (e, t = unsubToken(e)) => `e=${encodeURIComponent(e)}&t=${t}`;
  const g = await pub.request.get(`${base}/api/unsubscribe?${q(OPT)}`);
  ok(g.status() === 405 && !(await suppressed(OPT)), "GET on the one-click URL does not unsubscribe (405)");
  await pub.goto(`${base}/baja?${q(OPT)}`);
  ok((await pub.locator("text=¿Dejar de recibir ofertas?").count()) === 1 && !(await suppressed(OPT)), "/baja asks first, nothing changed yet");
  await pub.getByRole("button", { name: "Darme de baja · Unsubscribe" }).click();
  await pub.waitForSelector("text=Listo, te hemos dado de baja");
  const { data: s } = await db.from("email_suppressions").select("reason").eq("email", OPT).maybeSingle();
  ok(s?.reason === "unsubscribe", "email_suppressions row (unsubscribe)");
  ok((await optIn(OPT)) === false, "profiles.marketing_opt_in turned off");
  const p = await pub.request.post(`${base}/api/unsubscribe?${q(PARTNER)}`);
  ok(p.status() === 200 && (await suppressed(PARTNER)), "one-click POST (RFC 8058) → 200 + suppression");
  const bad = await pub.request.post(`${base}/api/unsubscribe?${q(NOC, "x".repeat(32))}`);
  ok(bad.status() === 400 && !(await suppressed(NOC)), "forged token → 400, nothing stored");
  await pub.goto(`${base}/baja?${q(NOC, "bad")}`);
  ok((await pub.locator("text=Enlace no válido").count()) === 1, "/baja with a bad token → 'Enlace no válido'");
});

await step("emails: suppressed never mailed commercially; service mail reaches everyone", async () => {
  await admin.goto(base + "/admin/emails");
  await admin.getByRole("tab", { name: "Clientes" }).click();
  await admin.getByLabel("Solo con consentimiento comercial").uncheck();
  await admin.fill('input[aria-label="Buscar contacto"]', OPT);
  ok((await admin.locator("ul li label").filter({ hasText: OPT }).count()) === 0, "unsubscribed customer gone from the list");
  const msg = await send({ to: [OPT, PARTNER, GUEST], subject: `${SUBJ} bis` });
  ok(msg.includes("1 emails preparados") && msg.includes(`${OPT} (dado de baja)`) && msg.includes(`${PARTNER} (dado de baja)`), "commercial: unsubscribed skipped ('dado de baja')");
  const msg2 = await send({ to: [NOC, UNK, OPT], purpose: "servicio", subject: `${SUBJ} servicio` });
  ok(msg2.includes("3 emails preparados") && !msg2.includes("omitidos"), "service mail goes to everyone selected");
  const cs = await campaigns();
  ok(cs.length === 3 && cs[1].sent === 1 && cs[1].skipped === 2 && cs[2].purpose === "servicio" && cs[2].sent === 3, "both campaigns stored");
  await admin.goto(base + "/admin/emails");
  await admin.getByRole("button", { name: "Enviarme una prueba" }).click();
  await admin.waitForSelector("text=Prueba enviada a tu email");
  ok((await campaigns()).length === 3, "test send not logged as a campaign");
});

await step("emails: cleanup", async () => {
  await db.from("email_campaigns").delete().like("subject", `%DB ${N}%`);
  await db.from("email_suppressions").delete().in("email", [PARTNER, OPT, NOC, UNK, GUEST]);
  await db.from("commerce_records").delete().eq("kind", "voucher").eq("id", guestCode ?? "-");
  await db.from("commerce_records").delete().eq("kind", "order").eq("id", guestOrder ?? "-");
  await deleteUsers([PARTNER, OPT, NOC]);
  if (sold0 !== undefined) await restoreSold(boughtOffer, sold0);
  ok((await campaigns()).length === 0 && !(await suppressed(OPT)), "campaigns, suppressions, accounts removed");
});

// ---------------------------------------------------------------- user roles (Admin › Usuarios → profiles.role)
const ROLEU = `rol${N}@ejemplo-test.es`, ROLEN = `Usuario Rol ${N}`;
const roleOf = async (id) => (await db.from("profiles").select("role").eq("id", id).single()).data.role;
let roleId;

await step("roles: Admin › Usuarios lists database accounts and changes profiles.role", async () => {
  roleId = await ensureUser(ROLEU, { name: ROLEN });
  await admin.goto(base + "/admin/usuarios");
  const sel = admin.getByLabel(`Rol de ${ROLEN}`);
  ok((await sel.count()) === 1, "test account listed");
  await sel.selectOption("editor");
  await toastText(admin, "Rol actualizado");
  ok((await roleOf(roleId)) === "editor", "profiles.role = editor");
  const { data: act } = await db.from("partner_records").select("data").eq("kind", "activity").eq("status", "usuario.rol").ilike("data->>target", `%${N}%`);
  ok(act?.length === 1 && act[0].data.details === "cliente → editor", "activity row usuario.rol (cliente → editor)");
});

await step("roles: editor permissions", async () => {
  const ed = await linkLogin(ROLEU);
  ok(new URL(ed.url()).pathname === "/admin", "editor magic link → /admin");
  await ed.goto(base + "/admin/blog");
  ok(new URL(ed.url()).pathname === "/admin/blog", "editor can open the blog");
  for (const path of ["/admin/emails", "/admin/pagos", "/admin/usuarios"]) {
    await ed.goto(base + path);
    ok(new URL(ed.url()).pathname === "/admin", `editor ${path} → /admin`);
  }
  ok((await ed.request.get(base + "/admin/csv/pedidos")).status() === 403, "editor blocked from CSV exports");
  await ed.context().close();
});

await step("roles: back to cliente; admin cannot demote itself", async () => {
  await admin.goto(base + "/admin/usuarios");
  await admin.getByLabel(`Rol de ${ROLEN}`).selectOption("cliente");
  await toastText(admin, "Rol actualizado");
  ok((await roleOf(roleId)) === "cliente", "profiles.role = cliente");
  await admin.goto(base + "/admin/usuarios");
  await admin.getByLabel("Rol de E2E Admin").selectOption("cliente");
  await toastText(admin, "No puedes quitarte a ti mismo el rol de administrador");
  const { data } = await db.from("profiles").select("role").eq("name", "E2E Admin");
  ok(data.every((x) => x.role === "admin"), "admin keeps its role");
  await admin.goto(base + "/admin/actividad?accion=usuario.rol");
  ok((await admin.locator("main").textContent()).includes(ROLEN), "Admin › Actividad shows the role change");
});

await step("roles: cleanup", async () => {
  await deleteUsers([ROLEU]);
  await cleanupActivity(String(N));
  ok(true, "test account removed");
});

await sleep(100);
await b.close();
