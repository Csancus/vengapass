"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { clsx } from "clsx";
import { useCart } from "./cart";
import { Logo } from "./ui";

const NAV = [
  { href: "/categoria-producto/restaurantes", label: "Gastro", emoji: "🍽️" },
  { href: "/categoria-producto/bebidas", label: "Bebidas", emoji: "🍹" },
  { href: "/categoria-producto/dulces", label: "Dulces", emoji: "🧁" },
  { href: "/categoria-producto/experiencias", label: "Experiencias", emoji: "🏍️" },
  { href: "/categoria-producto/bienestar", label: "Bienestar", emoji: "💆" },
  { href: "/categoria-producto/fiesta", label: "Fiesta", emoji: "🎉" },
];

export function Header() {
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
    router.push(`/tienda${q ? `?q=${encodeURIComponent(q)}` : ""}`);
  };

  return (
    <header className={clsx("sticky top-0 z-50 border-b transition", scrolled ? "border-black/5 bg-white/85 backdrop-blur-xl" : "border-transparent bg-white")}>
      <div className="container-x flex h-16 items-center gap-4 lg:h-[72px]">
        <Link href="/" aria-label="Vengapass, inicio" className="shrink-0">
          <Logo className="h-8 lg:h-9" />
        </Link>

        <form onSubmit={submit} className="relative ml-2 hidden flex-1 md:block lg:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Busca spa, Teide, cócteles, Costa Adeje…"
            className="h-11 w-full rounded-full bg-mist pl-10 pr-4 text-sm outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-brand-300"
            aria-label="Buscar ofertas"
          />
        </form>

        <nav className="ml-auto hidden items-center gap-1 text-sm font-semibold lg:flex">
          <Link href="/como-funciona" className="rounded-full px-3 py-2 hover:bg-mist">Cómo funciona</Link>
          <Link href="/regalos-tenerife" className="rounded-full px-3 py-2 hover:bg-mist">Regalos</Link>
          <Link href="/para-negocios" className="rounded-full px-3 py-2 text-brand-600 hover:bg-brand-50">Para negocios</Link>
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <Link href={user ? user.home : "/acceder"} className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold hover:bg-mist">
            <User className="size-5" />
            <span className="hidden max-w-28 truncate sm:inline">{user ? user.name.split(" ")[0] : "Acceder"}</span>
          </Link>
          <Link href="/carrito" aria-label={`Carrito, ${count} artículos`} className="relative grid size-11 place-items-center rounded-full hover:bg-mist">
            <ShoppingBag className="size-5" />
            {ready && count > 0 && (
              <span className="absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-magenta-500 px-1 text-[11px] font-bold text-white">{count}</span>
            )}
          </Link>
          <button className="grid size-11 place-items-center rounded-full hover:bg-mist lg:hidden" aria-label="Menú" onClick={() => setOpen((o) => !o)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div className="container-x hidden h-11 items-center gap-1 overflow-x-auto text-sm font-semibold lg:flex">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={clsx("whitespace-nowrap rounded-full px-3.5 py-1.5 transition", path === n.href ? "bg-brand-600 text-white" : "text-black/70 hover:bg-mist hover:text-ink")}
          >
            <span className="mr-1.5">{n.emoji}</span>
            {n.label}
          </Link>
        ))}
        <span className="mx-2 h-5 w-px bg-black/10" />
        <Link href="/ofertas-tenerife" className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-black/70 hover:bg-mist">Todas las zonas</Link>
        <Link href="/blog" className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-black/70 hover:bg-mist">Guías</Link>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <div className="container-x space-y-4 py-5">
            <form onSubmit={submit} className="relative md:hidden">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/40" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar ofertas" className="input h-11 rounded-full pl-10" />
            </form>
            <div className="grid grid-cols-2 gap-2">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-2xl bg-mist px-4 py-3 text-sm font-semibold">
                  {n.emoji} {n.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-1 text-sm font-semibold">
              <Link href="/como-funciona" className="py-2">Cómo funciona</Link>
              <Link href="/regalos-tenerife" className="py-2">Regalos</Link>
              <Link href="/ofertas-tenerife" className="py-2">Todas las zonas</Link>
              <Link href="/blog" className="py-2">Guías de Tenerife</Link>
              <Link href="/para-negocios" className="btn-primary mt-2">Registra tu negocio gratis</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
