"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Globe, X } from "lucide-react";
import { matchBrowserLang, type Lang } from "@/lib/i18n/config";
import { switchLang } from "@/lib/i18n/paths";
import { LANG_KEY, useAlternates, useLang } from "./lang";

const DISMISS_KEY = "vp_langbar_off";

/** Text of the bar, always in the suggested language. */
const COPY: Record<Lang, { text: string; cta: string; close: string }> = {
  es: { text: "Esta página también está disponible en español.", cta: "Ver en español", close: "Cerrar" },
  en: { text: "This page is also available in English.", cta: "View in English", close: "Close" },
  fr: { text: "Cette page existe aussi en français.", cta: "Voir en français", close: "Fermer" },
  de: { text: "Diese Seite gibt es auch auf Deutsch.", cta: "Auf Deutsch ansehen", close: "Schließen" },
  it: { text: "Questa pagina è disponibile anche in italiano.", cta: "Vedi in italiano", close: "Chiudi" },
  ru: { text: "Эта страница есть и на русском языке.", cta: "Открыть на русском", close: "Закрыть" },
};

/**
 * Small, dismissible bar: when the browser language (navigator.languages) is one of ours and differs
 * from the page language, suggest the same page in that language. Never redirects (SEO); an explicit
 * choice in the language switch or a dismissal (localStorage) silences it.
 */
export function LangSuggest() {
  const { lang } = useLang();
  const path = usePathname();
  const alts = useAlternates(path);
  const [suggest, setSuggest] = useState<Lang | null>(null);

  useEffect(() => {
    let s: Lang | undefined;
    try {
      if (localStorage.getItem(DISMISS_KEY) || localStorage.getItem(LANG_KEY)) return;
      s = matchBrowserLang(navigator.languages?.length ? navigator.languages : [navigator.language]);
    } catch {
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only information
    setSuggest(s && s !== lang ? s : null);
  }, [lang]);

  if (!suggest) return null;
  const c = COPY[suggest];
  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
    setSuggest(null);
  };
  return (
    <div lang={suggest} data-lang-suggest={suggest} className="border-b border-brand-100 bg-brand-50 text-sm text-brand-800">
      <div className="container-x flex items-center gap-3 py-2">
        <Globe className="size-4 shrink-0 text-brand-600" />
        <p className="min-w-0 flex-1">{c.text}</p>
        <a
          href={alts[suggest] ?? switchLang(path, suggest)}
          hrefLang={suggest}
          onClick={() => {
            try {
              localStorage.setItem(LANG_KEY, suggest);
            } catch {}
          }}
          className="shrink-0 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white hover:bg-brand-700"
        >
          {c.cta}
        </a>
        <button type="button" onClick={dismiss} aria-label={c.close} className="grid size-7 shrink-0 place-items-center rounded-full hover:bg-brand-100">
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
