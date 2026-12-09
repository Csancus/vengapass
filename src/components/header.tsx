"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Globe, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { clsx } from "clsx";
import { useCart } from "./cart";
import { Logo } from "./ui";
import { LangLink, useAlternates, useLang } from "./lang";
import { useFavorites } from "./favorites";
import { switchLang, toEs } from "@/lib/i18n/paths";
import { COMMON } from "@/lib/i18n/common";
import { LANGS, LANG_NAMES, type Lang } from "@/lib/i18n/config";

const NAV_ITEMS: { href: string; label: Record<Lang, string>; emoji: string }[] = [
  { href: "/categoria-producto/restaurantes", label: { es: "Gastro", en: "Food", fr: "Gastronomie", de: "Essen", it: "Gastronomia", ru: "Еда" }, emoji: "🍽️" },
  { href: "/categoria-producto/bebidas", label: { es: "Bebidas", en: "Drinks", fr: "Boissons", de: "Drinks", it: "Drink", ru: "Напитки" }, emoji: "🍹" },
  { href: "/categoria-producto/dulces", label: { es: "Dulces", en: "Sweets", fr: "Douceurs", de: "Süßes", it: "Dolci", ru: "Сладкое" }, emoji: "🧁" },
  { href: "/categoria-producto/experiencias", label: { es: "Experiencias", en: "Experiences", fr: "Expériences", de: "Erlebnisse", it: "Esperienze", ru: "Впечатления" }, emoji: "🏍️" },
  { href: "/categoria-producto/bienestar", label: { es: "Bienestar", en: "Wellness", fr: "Bien-être", de: "Wellness", it: "Benessere", ru: "Велнес" }, emoji: "💆" },
  { href: "/categoria-producto/fiesta", label: { es: "Fiesta", en: "Nightlife", fr: "Vie nocturne", de: "Nachtleben", it: "Vita notturna", ru: "Ночная жизнь" }, emoji: "🎉" },
];

function LangSwitch({ lang, path, className }: { lang: Lang; path: string; className?: string }) {
  const alts = useAlternates(path);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <div ref={ref} className={clsx("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${COMMON[lang].language}: ${LANG_NAMES[lang]}`}
        className="flex h-9 items-center gap-1 rounded-full bg-mist px-3 text-xs font-bold uppercase text-ink hover:bg-black/5"
      >
        <Globe className="size-3.5" /> {lang}
        <ChevronDown className={clsx("size-3 transition", open && "rotate-180")} />
      </button>
      {open && (
        <ul role="menu" className="absolute right-0 top-11 z-50 min-w-40 overflow-hidden rounded-2xl bg-white py-1 text-sm shadow-xl ring-1 ring-black/5">
          {LANGS.map((l) => (
            <li key={l} role="none">
              <LangLink to={l} current={lang} href={alts[l] ?? switchLang(path, l)} role="menuitem" className={clsx("flex items-center justify-between gap-3 px-4 py-2 hover:bg-mist", l === lang && "font-bold text-brand-600")} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** All languages as a flat list (mobile menu). */
function LangList({ lang, path }: { lang: Lang; path: string }) {
  const alts = useAlternates(path);
  return (
    <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={COMMON[lang].language}>
      {LANGS.map((l) => (
        <LangLink key={l} to={l} current={lang} href={alts[l] ?? switchLang(path, l)} className={clsx("rounded-xl px-3 py-2 text-center text-xs font-semibold", l === lang ? "bg-brand-600 text-white" : "bg-mist text-black/70")} />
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
              <div className="mb-2 sm:hidden"><LangList lang={lang} path={path} /></div>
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
