import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { SEGMENTS, fallbackChain, type Lang, type SegmentEs } from "@/lib/i18n/config";
import { COMMON } from "@/lib/i18n/common";
import { alternates, lp } from "@/lib/i18n/paths";
import { Markdown } from "./md";
import { Breadcrumbs } from "./ui";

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

/** Meta descriptions of the legal pages, per language. */
const DESC: Record<LegalFile, Record<Lang, string>> = {
  "aviso-legal": {
    es: "Aviso legal de Vengapass: datos del titular del sitio web, condiciones de uso, propiedad intelectual y legislación aplicable.",
    en: "Vengapass legal notice: details of the website owner, terms of use, intellectual property and applicable law.",
    fr: "Mentions légales de Vengapass : informations sur l’éditeur du site, conditions d’utilisation, propriété intellectuelle et droit applicable.",
    de: "Impressum von Vengapass: Angaben zum Betreiber der Website, Nutzungsbedingungen, geistiges Eigentum und anwendbares Recht.",
    it: "Note legali di Vengapass: dati del titolare del sito, condizioni d'uso, proprietà intellettuale e legge applicabile.",
    ru: "Правовая информация Vengapass: сведения о владельце сайта, условия использования, интеллектуальная собственность и применимое право.",
  },
  "condiciones-generales": {
    es: "Condiciones generales de compra de Vengapass: cómo funcionan los bonos, validez, cancelaciones, reembolsos y responsabilidades.",
    en: "Vengapass general terms and conditions: how vouchers work, validity, cancellations, refunds and responsibilities.",
    fr: "Conditions générales de Vengapass : fonctionnement des bons, validité, annulations, remboursements et responsabilités.",
    de: "Allgemeine Geschäftsbedingungen von Vengapass: wie Gutscheine funktionieren, Gültigkeit, Stornierung, Erstattung und Haftung.",
    it: "Condizioni generali di Vengapass: come funzionano i buoni, validità, cancellazioni, rimborsi e responsabilità.",
    ru: "Общие условия Vengapass: как работают купоны, срок действия, отмена, возврат денег и ответственность сторон.",
  },
  "politica-de-privacidad": {
    es: "Política de privacidad de Vengapass: qué datos personales tratamos, para qué, durante cuánto tiempo y cómo ejercer tus derechos.",
    en: "Vengapass privacy policy: which personal data we process, why, for how long and how to exercise your rights.",
    fr: "Politique de confidentialité de Vengapass : données personnelles traitées, finalités, durée de conservation et exercice de vos droits.",
    de: "Datenschutzerklärung von Vengapass: welche personenbezogenen Daten wir verarbeiten, wozu, wie lange und wie Sie Ihre Rechte ausüben.",
    it: "Informativa sulla privacy di Vengapass: quali dati personali trattiamo, perché, per quanto tempo e come esercitare i tuoi diritti.",
    ru: "Политика конфиденциальности Vengapass: какие персональные данные мы обрабатываем, зачем, как долго и как реализовать свои права.",
  },
  "politica-de-cookies-ue": {
    es: "Política de cookies de Vengapass: qué cookies usamos, para qué sirven y cómo aceptarlas, rechazarlas o cambiar tu elección.",
    en: "Vengapass cookie policy: which cookies we use, what they are for and how to accept, reject or change your choice.",
    fr: "Politique de cookies de Vengapass : cookies utilisés, à quoi ils servent et comment les accepter, les refuser ou modifier votre choix.",
    de: "Cookie-Richtlinie von Vengapass: welche Cookies wir verwenden, wozu sie dienen und wie Sie sie annehmen, ablehnen oder ändern.",
    it: "Cookie policy di Vengapass: quali cookie usiamo, a cosa servono e come accettarli, rifiutarli o modificare la tua scelta.",
    ru: "Политика cookie Vengapass: какие файлы cookie мы используем, зачем они нужны и как принять, отклонить их или изменить выбор.",
  },
};

/** Metadata of a legal page: title from its markdown, localized description; noindex (canonical + hreflang kept). */
export function legalMeta(file: LegalFile, lang: Lang): Metadata {
  return { title: legalTitle(file, lang), description: DESC[file][lang], robots: { index: false, follow: true }, alternates: alternates(lang, `/${file}`) };
}

/** Renders content/legal/*.md, with breadcrumbs (Home › page). */
export function LegalDoc({ file, lang = "es" }: { file: LegalFile; lang?: Lang }) {
  return (
    <div className="container-x max-w-3xl py-12">
      <Breadcrumbs lang={lang} className="mb-6" items={[{ href: lp(lang, "/"), label: COMMON[lang].crumbHome }, { label: legalTitle(file, lang) }]} />
      <article className="prose-vp">
        <Markdown md={read(file, lang)} />
      </article>
    </div>
  );
}
