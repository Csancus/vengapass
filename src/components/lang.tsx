"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { LANG_NAMES, isLang, type Lang } from "@/lib/i18n/config";
import { COMMON } from "@/lib/i18n/common";
import { lp } from "@/lib/i18n/paths";

const Ctx = createContext<Lang>("es");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>;
}

/** Current language plus helpers for client components. */
export function useLang() {
  const lang = useContext(Ctx);
  return { lang, t: COMMON[lang], href: (p: string) => lp(lang, p) };
}

/** Remembered explicit language choice (header switch / suggestion bar). */
export const LANG_KEY = "vp_lang";

/** hreflang alternates of the current page (from <link rel="alternate">), as paths. */
export function useAlternates(path: string) {
  const [alts, setAlts] = useState<{ path: string; map: Partial<Record<Lang, string>> }>({ path: "", map: {} });
  useEffect(() => {
    const map: Partial<Record<Lang, string>> = {};
    document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((l) => {
      const h = l.getAttribute("hreflang");
      if (isLang(h ?? undefined)) {
        try {
          map[h as Lang] = new URL(l.href).pathname;
        } catch {}
      }
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the <head> after navigation
    setAlts({ path, map });
  }, [path]);
  return alts.path === path ? alts.map : {};
}

/** Link to the current page in another language; remembers the choice. */
export function LangLink({ to, current, href, className, role }: { to: Lang; current: Lang; href: string; className?: string; role?: string }) {
  return (
    <a
      href={href}
      hrefLang={to}
      lang={to}
      role={role}
      aria-current={to === current ? "true" : undefined}
      onClick={() => {
        try {
          localStorage.setItem(LANG_KEY, to);
        } catch {}
      }}
      className={className}
    >
      {LANG_NAMES[to]}
    </a>
  );
}
