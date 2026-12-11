import "server-only";
import type { Lang } from "@/lib/i18n/config";

// Structure read from sanitized post HTML: H2 anchors (table of contents) and the FAQ section (FAQPage schema).

const FAQ_HEADINGS: Record<Lang, string> = {
  es: "Preguntas frecuentes",
  en: "Frequently asked questions",
  fr: "Questions fréquentes",
  de: "Häufige Fragen",
  it: "Domande frequenti",
  ru: "Частые вопросы",
};

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&nbsp;/g, " ");
const text = (html: string) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

function slugify(s: string) {
  const base = s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return base || "s";
}

/** Adds stable ids to every <h2> of sanitized HTML; returns the HTML and the table of contents. */
export function withHeadingIds(clean: string): { html: string; toc: { id: string; label: string }[] } {
  const toc: { id: string; label: string }[] = [];
  const used = new Set<string>();
  const html = clean.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    const label = text(inner);
    let id = slugify(label);
    for (let n = 2; used.has(id); n++) id = `${slugify(label)}-${n}`;
    used.add(id);
    toc.push({ id, label });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html, toc };
}

/** Questions and answers under the language's FAQ heading (### question, following blocks answer). */
export function faqOf(clean: string, lang: Lang): { q: string; a: string }[] {
  const parts = clean.split(/(?=<h2[\s>])/);
  const sec = parts.find((p) => text(p.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? "") === FAQ_HEADINGS[lang]);
  if (!sec) return [];
  return sec
    .split(/(?=<h3[\s>])/)
    .slice(1)
    .map((chunk) => {
      const m = chunk.match(/^<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*)$/);
      return m ? { q: text(m[1]), a: text(m[2].replace(/<div[^>]*data-block[\s\S]*?<\/div>/g, "")) } : null;
    })
    .filter((x): x is { q: string; a: string } => !!x && !!x.q && !!x.a);
}
