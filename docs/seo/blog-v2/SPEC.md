# Blog v2: one article per topic, identical in six languages

Goal: 24 topics (`topics.json`) × 6 languages (es, en, fr, de, it, ru) = 144 articles, plus the B2B low-season post (es/en, unchanged). Every language version of a topic is the **same article**: same sections in the same order, same facts, same images, same internal links, same offer cards, same FAQ. Only the language differs, plus a native, keyword-led title / H1 wording / meta / slug per market. The Spanish version is the master.

Very high SEO value: complete answer to the search intent, the primary keyword in title, first 100 words, one H2 and the meta description; natural secondary keywords in H2s; a practical-facts block; FAQ; strong internal linking; real photos with descriptive alt text.

## Files

- Staging folder: `docs/seo/blog-v2/<lang>/<slug>.md` (do NOT edit `docs/seo/articles/`; the coordinator moves files there at the end).
- Inputs: `topics.json` (groups, existing slugs, ids to keep), existing articles in `docs/seo/articles/<lang>/` (source material: reuse their good facts and phrasing), `src/lib/blog/seed.ts` (old short posts), keyword research `docs/seo/keywords-<lang>.csv` (`keyword;volume;cpc;competition;kd;intent;cluster`) and `docs/seo/blog-plan.md`, fact check `docs/seo/fact-check-2026-12.md`.
- Images: `content/images/images.json` (549 Tenerife photos: `file`, `alt.<lang>` in all six languages) and `blog-images.json` (81 blog photos under `/blog/…`, alt texts per language where they exist).
- Allowed internal links: `es-links.txt` (Spanish paths). The coordinator maps them to each language.

## Frontmatter (YAML, exactly these keys)

```yaml
---
group: g-d-moto                # from topics.json
lang: es
slug: alquilar-moto-en-tenerife # keep topics.json existingSlugs[lang] if present; otherwise new: lowercase latin, hyphens, keyword-based, ≤ 60 chars (ru: transliterated latin)
id: post-teide-es              # ONLY if topics.json keepIds[lang] exists; otherwise omit the key
title: "…"                     # H1, natural, primary keyword near the start, ≤ 70 chars
metaTitle: "…"                 # ≤ 60 chars
metaDescription: "…"           # 140–160 chars, keyword + concrete promise
excerpt: "…"                   # 1–2 sentences
cover: /places/…/….webp        # an existing webp in public/ (from images.json or blog-images.json)
coverAlt: "…"                  # alt in this language
category: "…"                  # one of the fixed names below
tags: ["…", "…"]               # 4–6
publishedAt: "2026-12-11"
relatedOffers: []              # only real offer slugs (list below) and only when the topic fits; else []
primaryKeyword: "…"            # from keywords-<lang>.csv, best volume for this intent
secondaryKeywords: ["…"]       # 5–8, from the CSV where possible
---
```

Categories (by key; use the name for the language):
- food: es Gastronomía · en Food and drink · fr Gastronomie · de Essen und Trinken · it Gastronomia · ru Еда и напитки
- experiences: es Experiencias · en Experiences · fr Expériences · de Erlebnisse · it Esperienze · ru Впечатления
- areas: es Zonas · en Areas · fr Régions · de Regionen · it Zone · ru Районы
- things: es Qué hacer · en Things to do · fr Que faire · de Unternehmungen · it Cosa fare · ru Чем заняться

Real offer slugs (the only ones allowed in relatedOffers / offer cards; all are Teide Moto Experience):
`tour-guiado-en-moto-al-teide-la-experiencia-definitiva-en-tenerife`, `tour-guiado-en-moto-por-anaga-bosques-miradores-y-carreteras-unicas`, `tour-guiado-en-moto-por-la-costa-sur-de-tenerife-acantilados-los-gigantes-y-carreteras-panoramicas`, `tour-guiado-en-moto-a-icod-de-los-vinos-y-garachico-la-ruta-mas-autentica-de-tenerife`, `alquiler-de-moto-voge-900-dsx-en-tenerife`, `alquiler-de-moto-voge-525-dsx-en-tenerife`.

## Body (Markdown subset the importer understands)

Supported: `##` / `###` headings, paragraphs, `-` and `1.` lists, tables, `**bold**`, `*italic*`, links, single-line `<figure>` and single-line offer-card `<div>`. Nothing else (no HTML other than those two, no images in Markdown syntax, no `#` H1 in the body).

Structure of every master (and therefore of every translation):
1. Intro, 2 short paragraphs, primary keyword in the first 100 words, says what the reader gets.
2. 6–9 `##` sections (`###` inside where useful), headings phrased the way people search.
3. One practical block: a table or list with prices (ranges, "approx."), opening/season, how to get there, time needed, etc.
4. Exactly 3 figures, spread through the article, one line each:
   `<figure><img src="/places/adeje/x.webp" alt="ALT IN THIS LANGUAGE"><figcaption>Caption in this language</figcaption></figure>`
   Take the alt from `images.json` `alt.<lang>` (or `blog-images.json`), or write a better descriptive one. The cover must be a 4th, different photo. Choose photos that really show what the paragraph says.
   Write the figure exactly in this short form: no width/height, no photo credit, no links in the caption. The coordinator adds size and the licence credit (Foto/Photo/Bild/Фото) from the image catalogues, plus the cover-photo credit line at the end. Do not write a cover credit line yourself.
5. `## Preguntas frecuentes` (en "Frequently asked questions", fr "Questions fréquentes", de "Häufige Fragen", it "Domande frequenti", ru "Частые вопросы") with exactly 5 `###` questions, each answered in 2–4 sentences.
6. A short closing paragraph that leads to the offers/landing page that fits (internal link).

Length: master 1,600–2,000 words of body text (FAQ included). Translations within ±15 % of the master's word count.

Internal links (6–10 per article, inside the text, descriptive anchors):
- Site pages: write the **Spanish path** from `es-links.txt` exactly, e.g. `[Los Gigantes](/tenerife/los-gigantes)`, `[las mejores playas](/tenerife/top-10/mejores-playas-de-tenerife)`. Translations keep the very same Spanish paths; the coordinator localises them.
- Other blog articles: `[anchor](blog:g-teide)` with the target topic's group id from `topics.json`. 2–3 per article, to related topics.
- No external links, no product pages (`/producto/…`), no vendor pages.

Offer cards: only in topics where a real offer fits (moto rental, Teide by motorbike, excursions, sights of Teide/Anaga/north/south coast routes). One or two, same slugs and same position in all languages:
`<div data-block="offer-card" data-slug="tour-guiado-en-moto-al-teide-la-experiencia-definitiva-en-tenerife"></div>`

## Content rules

- Facts must be true. Use the existing articles, places and top-10 content and the fact-check file; verify anything uncertain on the web (official sites: tenerife.es / webtenerife, parques nacionales, cabildo, AEMET, Volcano Teleférico). If still uncertain, write it more generally rather than inventing. Prices: realistic ranges marked as approximate; no exact opening hours unless verified.
- Do not name or recommend specific restaurants, bars, clubs, spas or boat companies (no invented or unverified venues). Describe areas, streets, types of place, what to order. Public landmarks and well-known attractions (Teide, Siam Park, Loro Parque, Pirámides de Güímar, Auditorio, Mercado de Nuestra Señora de África, Teleférico) may be named.
- No warnings about scams, unknown numbers or payment fraud. No fake reviews, ratings or testimonials.
- Human copy: short, concrete sentences, local detail, practical advice. No agency style ("claim – dash – punchline"), no filler ("in this article we will"), no empty superlatives.
- Spanish master: Spain Spanish, tú form.
- Translations: native, idiomatic, market-aware, not word for word. de: du for consumers. fr: French typography (non-breaking space before ; : ? ! and inside « »), curly apostrophes ’. it: straight apostrophes '. ru: Cyrillic transliteration of place names as on the site's ru pages (e.g. Ла-Гомера, Лос-Кристианос, Пуэрто-де-ла-Крус), « » quotes. en: British English.
- Same sections, same order, same number of list items, same table rows, same 3 figures (same src), same links (same targets), same offer cards, same 5 FAQ questions. Title/H2 wording may differ only to use the language's own keyword naturally.

## Self-check before finishing (run it)

`node docs/seo/blog-v2/check.mjs <lang> [slug…]` validates frontmatter, word count, figures, links, offer slugs and structural parity with the es master. Fix everything it reports.
