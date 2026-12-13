import Link from "next/link";
import { Lock, Mail } from "lucide-react";
import type { Lang } from "@/lib/i18n/config";
import { COMMON } from "@/lib/i18n/common";
import { lp } from "@/lib/i18n/paths";
import { SITE } from "@/lib/queries";
import { footerPosts } from "@/lib/blog/footer";
import { categoryLinks, landingLinks, tenerifeLinks, topZones, zoneLinks, type NavLink } from "@/lib/links";
import { PT } from "@/lib/places/i18n";
import { CookieSettingsLink } from "./consent";
import { Logo } from "./ui";
import { SocialLinks } from "./social";

/** One footer column of keyword links. */
function Col({ title, links, testId }: { title: string; links: NavLink[]; testId?: string }) {
  if (!links.length) return null;
  return (
    <div>
      <p className="mb-3 font-display text-sm font-bold text-white">{title}</p>
      <ul className="space-y-2 text-sm" data-testid={testId}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="line-clamp-2 hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Site footer, also the cross-linking hub: keyword links to the top zones, categories, key landings, the
 * latest guides of the language (from the blog store, cached) and the B2B pages. Indexable targets only.
 */
export async function Footer({ lang }: { lang: Lang }) {
  const t = COMMON[lang];
  const L = (p: string) => lp(lang, p);
  const posts = await footerPosts(lang, 5);
  const cols: { title: string; links: NavLink[]; testId?: string }[] = [
    // Places hub: island guide, the six regions and the top-10 index (indexable in this language only).
    { title: PT[lang].tenerife, links: tenerifeLinks(lang), testId: "footer-tenerife" },
    { title: t.zonesTitle, links: zoneLinks(lang, topZones(lang, 6), 6) },
    { title: t.categories, links: categoryLinks(lang, undefined, 6) },
    { title: t.footerIdeas, links: landingLinks(lang, ["que-hacer-en-tenerife", "ofertas-tenerife", "planes-en-pareja-tenerife", "regalos-tenerife", "brunch-tenerife", "tarjeta-regalo-tenerife"], 6) },
    // The blog index is indexable only in languages with posts of their own.
    { title: t.guidesLong, links: posts.length ? [...posts.map((p) => ({ href: p.href, label: p.title })), { href: L("/blog"), label: t.blog }] : [], testId: "footer-blog" },
    {
      title: "Vengapass",
      links: [
        { href: L("/como-funciona"), label: t.howItWorks },
        { href: L("/para-negocios"), label: t.forBusinesses },
        { href: L("/registro-de-vendedor"), label: t.registerBiz },
        { href: L("/negocios"), label: t.partnerBusinesses },
        { href: L("/mapa"), label: t.map },
        { href: L("/contacto"), label: t.contact },
      ],
    },
  ];
  return (
    <footer className="mt-24 bg-ink text-white/70">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-3 lg:grid-cols-[1.3fr_repeat(6,1fr)]">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <Logo white className="h-9" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {t.footerAbout} {SITE.tagline[lang]}.
          </p>
          <a href={`mailto:${SITE.email}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-sun-400">
            <Mail className="size-4" /> {SITE.email}
          </a>
          <SocialLinks className="mt-4" />
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs">
            <Lock className="size-3.5" /> {t.securePay}
          </p>
        </div>
        {cols.map((c) => (
          <Col key={c.title} {...c} />
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 pr-20 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vengapass.com · {t.rights}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href={L("/condiciones-generales")} className="hover:text-white">{t.terms}</Link>
            <Link href={L("/aviso-legal")} className="hover:text-white">{t.legalNotice}</Link>
            <Link href={L("/politica-de-privacidad")} className="hover:text-white">{t.privacy}</Link>
            <Link href={L("/politica-de-cookies-ue")} className="hover:text-white">{t.cookies}</Link>
            <CookieSettingsLink className="hover:text-white" label={t.cookieSettings} />
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PreviewBanner({ lang }: { lang: Lang }) {
  if (process.env.SITE_INDEXABLE === "1") return null;
  const t = COMMON[lang];
  return (
    <div className="bg-gradient-to-r from-brand-700 via-plum-600 to-magenta-500 px-4 py-1.5 text-center text-xs font-medium text-white">
      {t.previewBanner} <b>DEMO</b> {t.previewBanner2}{" "}
      <Link href={lp(lang, "/acceder")} className="underline underline-offset-2">{t.tryPanels}</Link>
    </div>
  );
}
