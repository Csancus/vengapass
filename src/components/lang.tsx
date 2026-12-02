"use client";

import { createContext, useContext } from "react";
import type { Lang } from "@/lib/i18n/config";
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
