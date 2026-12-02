import { readFileSync } from "node:fs";
import path from "node:path";

/** Renders the legal texts migrated from the WordPress site (content/legal/*.md). */
export function LegalDoc({ file }: { file: string }) {
  const md = readFileSync(path.join(process.cwd(), "content/legal", `${file}.md`), "utf8");
  const blocks = md.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <article className="container-x prose-vp max-w-3xl py-12">
      {blocks.map((b, i) => {
        if (b.startsWith("# ")) return <h1 key={i}>{b.slice(2)}</h1>;
        if (b.startsWith("## ")) return <h2 key={i}>{b.slice(3)}</h2>;
        return <p key={i}>{b}</p>;
      })}
    </article>
  );
}
