# Blog articles (v2, 2026-12-11)

24 topics × 6 languages (es, en, fr, de, it, ru) = 144 articles, one file per article: `<lang>/<slug>.md`.
Every language version of a topic is the same article (same sections, facts, photos, links, offer cards, FAQ); only the language and the market keyword differ. The Spanish version is the master.

- Rules and frontmatter: `docs/seo/blog-v2/SPEC.md`; topic list and slugs to keep: `docs/seo/blog-v2/topics.json`.
- Writing workflow: draft in `docs/seo/blog-v2/<lang>/` (Spanish paths + `blog:<group>` links, short `<figure>`), check with `node docs/seo/blog-v2/check.mjs all`, then `node docs/seo/blog-v2/finalize.mjs --write` localises links, adds image sizes and licence credits and writes here.
- Publish: `node scripts/import-articles.mjs --env .env.local` (upsert by id; `id:` in the frontmatter keeps an older post under its slug).
- The B2B low-season post (es/en) lives only in the database / `src/lib/blog/seed.ts`. The old short guachinche explainer was merged into `g-es-mejores-guachinches` and soft-deleted.
