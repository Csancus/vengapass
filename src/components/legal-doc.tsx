import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { SEGMENTS, fallbackChain, type Lang, type SegmentEs } from "@/lib/i18n/config";
import { Markdown } from "./md";

/**
 * Legal pages: content/legal/<spanish-segment>.md, and per prefixed language
 * content/legal/<lang>/<localized-segment>.md (e.g. en/terms.md, fr/conditions-generales.md).
 * A language without its own file shows the English text (legal pages are noindex anyway).
 */
type LegalFile = Extract<SegmentEs, "condiciones-generales" | "aviso-legal" | "politica-de-privacidad" | "politica-de-cookies-ue">;

function fileFor(file: LegalFile, lang: Lang) {
  const rel = lang === "es" ? `${file}.md` : path.join(lang, `${SEGMENTS[lang][file]}.md`);
  return path.join(process.cwd(), "content/legal", rel);
}

function read(file: LegalFile, lang: Lang) {
  for (const l of fallbackChain(lang)) {
    const f = fileFor(file, l);
    if (existsSync(f)) return readFileSync(f, "utf8");
  }
  return readFileSync(fileFor(file, "es"), "utf8");
}

export function legalTitle(file: LegalFile, lang: Lang) {
  const md = read(file, lang);
  return md.match(/^# (.+)$/m)?.[1]?.trim() ?? file;
}

/** Renders content/legal/*.md. */
export function LegalDoc({ file, lang = "es" }: { file: LegalFile; lang?: Lang }) {
  return (
    <article className="container-x prose-vp max-w-3xl py-12">
      <Markdown md={read(file, lang)} />
    </article>
  );
}
