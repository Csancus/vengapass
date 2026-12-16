import Link from "next/link";
import { clsx } from "clsx";
import { LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";
import { ROLE_LABEL } from "@/lib/auth";
import type { User } from "@/lib/types";
import { DashNav, type NavItem } from "./dash-nav";
import { Logo } from "./ui";
export { StatusPill, Table } from "./dash-ui";

// Demo banner only when the site runs on demo data (no Supabase project configured).
const DB = !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export function DashShell({ user, nav, area, children }: { user: User; nav: NavItem[]; area: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-mist">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-black/5 bg-white lg:flex">
        <div className="p-5">
          <Link href="/"><Logo className="h-8" /></Link>
          <p className="mt-3 text-[11px] font-bold uppercase tracking-[.16em] text-magenta-500">{area}</p>
        </div>
        <DashNav items={nav} />
        <div className="mt-auto border-t border-black/5 p-4">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-black/45">{ROLE_LABEL[user.role]}</p>
          <form action={logout} className="mt-3">
            <button className="flex items-center gap-2 text-xs font-semibold text-black/50 hover:text-red-600"><LogOut className="size-3.5" /> Cerrar sesión</button>
          </form>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 border-b border-black/5 bg-white/90 backdrop-blur lg:hidden">
          <div className="flex h-14 items-center justify-between px-4">
            <Link href="/"><Logo className="h-7" /></Link>
            <form action={logout}><button className="text-xs font-semibold text-black/50">Salir</button></form>
          </div>
          <DashNav items={nav} mobile />
        </header>
        {!DB && <div className="bg-amber-50 px-4 py-1.5 text-center text-[11px] text-amber-800">Modo demo · datos de ejemplo, los cambios no se guardan</div>}
        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export function PageHead({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
        {sub && <p className="mt-1 text-sm text-black/55">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Stat({ label, value, hint, tone = "brand" }: { label: string; value: string; hint?: string; tone?: "brand" | "green" | "amber" | "pink" }) {
  const tones = { brand: "text-brand-700", green: "text-emerald-700", amber: "text-amber-700", pink: "text-magenta-600" };
  return (
    <div className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-black/5">
      <p className="text-xs font-semibold text-black/50">{label}</p>
      <p className={clsx("mt-1 font-display text-3xl font-extrabold", tones[tone])}>{value}</p>
      {hint && <p className="mt-1 text-xs text-black/45">{hint}</p>}
    </div>
  );
}

export function Panel({ title, action, children, className }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={clsx("rounded-3xl bg-white p-5 shadow-card ring-1 ring-black/5", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="font-display text-lg font-bold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** Tiny dependency-free bar chart */
export function Bars({ data, format = (n: number) => String(n) }: { data: { label: string; value: number }[]; format?: (n: number) => string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="flex h-48 items-end gap-2">
      {data.map((d) => (
        <div key={d.label} className="group flex h-full flex-1 flex-col items-center gap-1.5">
          <span className="text-[10px] font-semibold text-black/45 opacity-0 transition group-hover:opacity-100">{format(d.value)}</span>
          <div className="flex w-full flex-1 items-end">
            <div className="w-full rounded-t-lg bg-gradient-to-t from-brand-600 to-magenta-500 transition group-hover:brightness-110" style={{ height: `${(d.value / max) * 100}%`, minHeight: 4 }} />
          </div>
          <span className="text-[10px] text-black/45">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
