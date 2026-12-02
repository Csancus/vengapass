import { readFileSync } from "node:fs";
import path from "node:path";
import type { Lang } from "@/lib/i18n/config";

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

/** Inline **bold** only; everything else is plain text (no HTML injection from markdown). */
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
  );
}

/** Renders content/legal/*.md: #, ##, ###, paragraphs, "- " lists and **bold**. */
export function LegalDoc({ file, lang = "es" }: { file: string; lang?: Lang }) {
  const blocks = read(file, lang)
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);
  return (
    <article className="container-x prose-vp max-w-3xl py-12">
      {blocks.map((b, i) => {
        if (b.startsWith("### ")) return <h3 key={i}>{inline(b.slice(4))}</h3>;
        if (b.startsWith("## ")) return <h2 key={i}>{inline(b.slice(3))}</h2>;
        if (b.startsWith("# ")) return <h1 key={i}>{inline(b.slice(2))}</h1>;
        const lines = b.split("\n");
        if (lines.every((l) => l.startsWith("- ")))
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.slice(2))}</li>
              ))}
            </ul>
          );
        return <p key={i}>{inline(lines.join(" "))}</p>;
      })}
    </article>
  );
}
