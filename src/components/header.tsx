"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { clsx } from "clsx";
import { useCart } from "./cart";
import { Logo } from "./ui";
import { useLang } from "./lang";
import { useFavorites } from "./favorites";
import { switchLang, toEs } from "@/lib/i18n/paths";
import type { Lang } from "@/lib/i18n/config";

const NAV_ITEMS = [
  { href: "/categoria-producto/restaurantes", label: { es: "Gastro", en: "Food" }, emoji: "🍽️" },
  { href: "/categoria-producto/bebidas", label: { es: "Bebidas", en: "Drinks" }, emoji: "🍹" },
  { href: "/categoria-producto/dulces", label: { es: "Dulces", en: "Sweets" }, emoji: "🧁" },
  { href: "/categoria-producto/experiencias", label: { es: "Experiencias", en: "Experiences" }, emoji: "🏍️" },
  { href: "/categoria-producto/bienestar", label: { es: "Bienestar", en: "Wellness" }, emoji: "💆" },
  { href: "/categoria-producto/fiesta", label: { es: "Fiesta", en: "Nightlife" }, emoji: "🎉" },
];

/** hreflang alternates of the current page (from <link rel="alternate">), as paths. */
function useAlternates(path: string) {
  const [alts, setAlts] = useState<{ path: string; map: Partial<Record<Lang, string>> }>({ path: "", map: {} });
  useEffect(() => {
    const map: Partial<Record<Lang, string>> = {};
    document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((l) => {
      const h = l.getAttribute("hreflang");
      if (h === "es" || h === "en") {
        try {
          map[h] = new URL(l.href).pathname;
        } catch {}
      }
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the <head> after navigation
    setAlts({ path, map });
  }, [path]);
  return alts.path === path ? alts.map : {};
}

function LangSwitch({ lang, path, className }: { lang: Lang; path: string; className?: string }) {
  const alts = useAlternates(path);
  return (
    <div className={clsx("flex items-center rounded-full bg-mist p-0.5 text-xs font-bold", className)} role="group" aria-label="Idioma / Language">
      {(["es", "en"] as const).map((l) => (
        <a
          key={l}
          href={alts[l] ?? switchLang(path, l)}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => {
            try {
              localStorage.setItem("vp_lang", l);
            } catch {}
          }}
          className={clsx("rounded-full px-2.5 py-1.5 uppercase", l === lang ? "bg-white text-ink shadow-sm" : "text-black/50 hover:text-ink")}
        >
          {l}
        </a>
      ))}
    </div>
  );
}

export function Header() {
  const { lang, t, href } = useLang();
  const { ids: favIds, ready: favReady } = useFavorites();
  const NAV = NAV_ITEMS.map((n) => ({ ...n, href: href(n.href), label: n.label[lang] }));
  const { count, ready } = useCart();
  const [user, setUser] = useState<{ name: string; home: string } | null>(null);
  useEffect(() => {
    const m = document.cookie.match(/(?:^|; )vp_who=([^;]+)/);
    if (!m) return;
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read client cookie once
      setUser(JSON.parse(decodeURIComponent(m[1])));
    } catch {}
  }, []);
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- close mobile menu on navigation
  useEffect(() => setOpen(false), [path]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(href(`/tienda${q ? `?q=${encodeURIComponent(q)}` : ""}`));
  };

  return (
    <header className={clsx("sticky top-0 z-50 border-b transition", scrolled ? "border-black/5 bg-white/85 backdrop-blur-xl" : "border-transparent bg-white")}>
      <div className="container-x flex h-16 items-center gap-4 lg:h-[72px]">
        <Link href={href("/")} aria-label={t.home} className="shrink-0">
          <Logo className="h-8 lg:h-9" />
        </Link>

        <form onSubmit={submit} className="relative ml-2 hidden flex-1 md:block lg:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.searchPh}
            className="h-11 w-full rounded-full bg-mist pl-10 pr-4 text-sm outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-brand-300"
            aria-label={t.searchShort}
          />
        </form>

        <nav className="ml-auto hidden items-center gap-1 text-sm font-semibold lg:flex">
          <Link href={href("/como-funciona")} className="rounded-full px-3 py-2 hover:bg-mist">{t.howItWorks}</Link>
          <Link href={href("/regalos-tenerife")} className="rounded-full px-3 py-2 hover:bg-mist">{t.gifts}</Link>
          <Link href={href("/para-negocios")} className="rounded-full px-3 py-2 text-brand-600 hover:bg-brand-50">{t.forBusinesses}</Link>
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <LangSwitch lang={lang} path={path} className="hidden sm:flex" />
          <Link href={href("/favoritos")} aria-label={t.favorites} className="relative grid size-11 place-items-center rounded-full hover:bg-mist">
            <Heart className="size-5" />
            {favReady && favIds.length > 0 && (
              <span className="absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white">{favIds.length}</span>
            )}
          </Link>
          <Link href={user ? (user.home.startsWith("/mi-cuenta") ? href(user.home) : user.home) : href("/acceder")} className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold hover:bg-mist">
            <User className="size-5" />
            <span className="hidden max-w-28 truncate sm:inline">{user ? user.name.split(" ")[0] : t.login}</span>
          </Link>
          <Link href={href("/carrito")} aria-label={t.cartAria(count)} className="relative grid size-11 place-items-center rounded-full hover:bg-mist">
            <ShoppingBag className="size-5" />
            {ready && count > 0 && (
              <span className="absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-magenta-500 px-1 text-[11px] font-bold text-white">{count}</span>
            )}
          </Link>
          <button className="grid size-11 place-items-center rounded-full hover:bg-mist lg:hidden" aria-label={t.menu} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div className="container-x hidden h-11 items-center gap-1 overflow-x-auto text-sm font-semibold lg:flex">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={clsx("whitespace-nowrap rounded-full px-3.5 py-1.5 transition", path === n.href || toEs(path) === toEs(n.href) ? "bg-brand-600 text-white" : "text-black/70 hover:bg-mist hover:text-ink")}
          >
            <span className="mr-1.5">{n.emoji}</span>
            {n.label}
          </Link>
        ))}
        <span className="mx-2 h-5 w-px bg-black/10" />
        <Link href={href("/ofertas-tenerife")} className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-black/70 hover:bg-mist">{t.allZones}</Link>
        <Link href={href("/mapa")} className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-black/70 hover:bg-mist">{t.map}</Link>
        <Link href={href("/blog")} className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-black/70 hover:bg-mist">{t.guides}</Link>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <div className="container-x space-y-4 py-5">
            <form onSubmit={submit} className="relative md:hidden">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/40" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchShort} className="input h-11 rounded-full pl-10" />
            </form>
            <div className="grid grid-cols-2 gap-2">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-2xl bg-mist px-4 py-3 text-sm font-semibold">
                  {n.emoji} {n.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-1 text-sm font-semibold">
              <LangSwitch lang={lang} path={path} className="self-start sm:hidden" />
              <Link href={href("/como-funciona")} className="py-2">{t.howItWorks}</Link>
              <Link href={href("/regalos-tenerife")} className="py-2">{t.gifts}</Link>
              <Link href={href("/ofertas-tenerife")} className="py-2">{t.allZones}</Link>
              <Link href={href("/mapa")} className="py-2">{t.map}</Link>
              <Link href={href("/blog")} className="py-2">{t.guidesLong}</Link>
              <Link href={href("/contacto")} className="py-2">{t.contact}</Link>
              <Link href={href("/para-negocios")} className="btn-primary mt-2">{t.registerFree}</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
