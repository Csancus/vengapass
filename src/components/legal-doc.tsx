import { readFileSync } from "node:fs";
import path from "node:path";
import type { Lang } from "@/lib/i18n/config";
import { Markdown } from "./md";

/** Legal pages: Spanish file name → English file in content/legal/en/. */
export const LEGAL_EN: Record<string, string> = {
  "condiciones-generales": "terms",
  "aviso-legal": "legal-notice",
  "politica-de-privacidad": "privacy-policy",
  "politica-de-cookies-ue": "cookie-policy",
};

export function legalTitle(file: string, lang: Lang) {
  const md = read(file, lang);
  return md.match(/^# (.+)$/m)?.[1]?.trim() ?? file;
}

function read(file: string, lang: Lang) {
  const rel = lang === "en" ? path.join("en", `${LEGAL_EN[file]}.md`) : `${file}.md`;
  return readFileSync(path.join(process.cwd(), "content/legal", rel), "utf8");
}

/** Renders content/legal/*.md. */
export function LegalDoc({ file, lang = "es" }: { file: string; lang?: Lang }) {
  return (
    <article className="container-x prose-vp max-w-3xl py-12">
      <Markdown md={read(file, lang)} />
    </article>
  );
}
