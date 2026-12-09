// Database mode: the SEO blog articles (docs/seo/articles, 6 languages) load into blog_posts and
// render; every internal link in them works; hreflang groups, blog indexes and sitemap list them.
//   bash tests/e2e/build.sh db && bash tests/e2e/run.sh supabase-blog
import { spawnSync } from "node:child_process";
import { ok, step, db, b, base } from "./db-helpers.mjs";

const PREFIX = { es: "", en: "/en", fr: "/fr", de: "/de", it: "/it", ru: "/ru" };
const postUrl = (p) => `${PREFIX[p.lang]}/blog/${p.slug}`;
let posts = [];

await step("import the articles (idempotent upsert)", async () => {
  const r = spawnSync(process.execPath, ["scripts/import-articles.mjs", "--env", ".env.test", "--test-only"], { encoding: "utf8" });
  ok(r.status === 0 && /48 upserted|\d+ upserted/.test(r.stdout), `import: ${(r.stdout.trim().split("\n").pop() || r.stderr.trim().split("\n").pop() || "").slice(0, 80)}`);
  const { data } = await db.from("blog_posts").select("id, group_id, lang, slug, data").like("id", "post-%").eq("status", "publicado").is("deleted_at", null);
  posts = (data ?? []).filter((p) => p.id === `post-${p.lang}-${p.slug}`) // imported articles (seed posts use other ids)
    .map((p) => ({ id: p.id, group: p.group_id, lang: p.lang, slug: p.slug, title: p.data.title }));
  const per = Object.fromEntries(Object.keys(PREFIX).map((l) => [l, posts.filter((p) => p.lang === l).length]));
  ok(Object.values(per).every((n) => n >= 8), `≥ 8 articles per language: ${JSON.stringify(per)}`);
});

const ctx = await b.newContext();
const get = async (path) => {
  const r = await ctx.request.get(base + path, { maxRedirects: 5 });
  return { status: r.status(), html: r.status() < 400 ? await r.text() : "" };
};

const links = new Map(); // href → first article using it
await step("every article page renders (200, title, lang, hreflang)", async () => {
  let bad = [];
  for (const p of posts) {
    const { status, html } = await get(postUrl(p));
    const sibs = posts.filter((x) => x.group === p.group).length;
    const alts = (html.match(/<link[^>]+rel="alternate"[^>]+hreflang="(es|en|fr|de|it|ru)"/g) ?? []).length;
    const titleOk = html.includes(p.title.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;").slice(0, 25)) || html.includes(p.title.slice(0, 25));
    if (status !== 200 || !titleOk || !html.includes(`lang="${p.lang}`) || (sibs > 1 && alts < sibs) || /noindex/.test(html.match(/<meta name="robots"[^>]*>/)?.[0] ?? "")) bad.push(`${p.lang}/${p.slug} (${status}${titleOk ? "" : ", title"}${alts < sibs ? `, hreflang ${alts}/${sibs}` : ""})`);
    const art = html.slice(html.indexOf("<article"), html.indexOf("</article>"));
    for (const m of art.matchAll(/href="(\/[^"#?]*)/g)) if (!links.has(m[1])) links.set(m[1], `${p.lang}/${p.slug}`);
  }
  ok(!bad.length, `${posts.length} article pages OK${bad.length ? `; bad: ${bad.slice(0, 6).join(", ")}` : ""}`);
});

await step("internal links in the articles resolve", async () => {
  const dead = [];
  for (const [href, from] of links) {
    const { status } = await get(href);
    if (status >= 400) dead.push(`${href} (${status}, in ${from})`);
  }
  ok(!dead.length, `${links.size} internal links checked${dead.length ? `; dead: ${dead.slice(0, 8).join(" · ")}` : ""}`);
});

await step("blog indexes list the articles and are indexable", async () => {
  const bad = [];
  for (const l of Object.keys(PREFIX)) {
    const { status, html } = await get(`${PREFIX[l]}/blog`);
    const mine = posts.filter((p) => p.lang === l);
    const listed = mine.filter((p) => html.includes(`/blog/${p.slug}"`)).length;
    const robots = html.match(/<meta name="robots"[^>]*>/)?.[0] ?? "";
    if (status !== 200 || listed < Math.min(8, mine.length) || /noindex/.test(robots)) bad.push(`${l}: ${status}, ${listed}/${mine.length} listed${/noindex/.test(robots) ? ", noindex" : ""}`);
  }
  ok(!bad.length, `blog index in 6 languages${bad.length ? `; ${bad.join(" · ")}` : ""}`);
});

await step("sitemap lists the articles", async () => {
  const { html } = await get("/sitemap.xml");
  const missing = posts.filter((p) => !html.includes(`/blog/${p.slug}<`));
  ok(!missing.length, `sitemap has all ${posts.length} articles${missing.length ? `; missing ${missing.slice(0, 5).map(postUrl).join(", ")}` : ""}`);
});

await b.close();
