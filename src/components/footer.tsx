import Link from "next/link";
import { Lock, Mail } from "lucide-react";
import type { Lang } from "@/lib/i18n/config";
import { COMMON } from "@/lib/i18n/common";
import { lp } from "@/lib/i18n/paths";
import { SITE, allCategories, allZones } from "@/lib/queries";
import { CookieSettingsLink } from "./consent";
import { Logo } from "./ui";

export function Footer({ lang }: { lang: Lang }) {
  const t = COMMON[lang];
  const L = (p: string) => lp(lang, p);
  return (
    <footer className="mt-24 bg-ink text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo white className="h-9" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {t.footerAbout} {SITE.tagline[lang]}.
          </p>
          <a href={`mailto:${SITE.email}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-sun-400">
            <Mail className="size-4" /> {SITE.email}
          </a>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs">
            <Lock className="size-3.5" /> {t.securePay}
          </p>
        </div>
        <div>
          <h3 className="mb-3 font-display text-sm font-bold text-white">{t.categories}</h3>
          <ul className="space-y-2 text-sm">
            {allCategories(lang).map((c) => (
              <li key={c.slug}>
                <Link href={L(`/categoria-producto/${c.slug}`)} className="hover:text-white">{c.name}</Link>
              </li>
            ))}
            <li><Link href={L("/regalos-tenerife")} className="hover:text-white">{t.gifts}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-display text-sm font-bold text-white">{t.zonesTitle}</h3>
          <ul className="space-y-2 text-sm">
            {allZones(lang).slice(0, 8).map((z) => (
              <li key={z.slug}>
                <Link href={L(`/tenerife/${z.slug}`)} className="hover:text-white">{z.name}</Link>
              </li>
            ))}
            <li><Link href={L("/mapa")} className="hover:text-white">{t.map}</Link></li>
            <li><Link href={L("/ofertas-tenerife")} className="hover:text-white">{t.seeAll}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-display text-sm font-bold text-white">Vengapass</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href={L("/como-funciona")} className="hover:text-white">{t.howItWorks}</Link></li>
            <li><Link href={L("/que-hacer-en-tenerife")} className="hover:text-white">{t.thingsToDo}</Link></li>
            <li><Link href={L("/blog")} className="hover:text-white">{t.blog}</Link></li>
            <li><Link href={L("/favoritos")} className="hover:text-white">{t.favorites}</Link></li>
            <li><Link href={L("/contacto")} className="hover:text-white">{t.contact}</Link></li>
            <li><Link href={L("/para-negocios")} className="hover:text-white">{t.forBusinesses}</Link></li>
            <li><Link href={L("/registro-de-vendedor")} className="hover:text-white">{t.registerBiz}</Link></li>
            <li><Link href={L("/acceder")} className="hover:text-white">{t.login}</Link></li>
          </ul>
        </div>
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
