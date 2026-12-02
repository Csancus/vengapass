"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const TABS = [
  { href: "/mi-cuenta", label: "Resumen" },
  { href: "/mi-cuenta/bonos", label: "Mis bonos" },
  { href: "/mi-cuenta/pedidos", label: "Pedidos" },
  { href: "/mi-cuenta/perfil", label: "Perfil" },
];

export function AccountTabs() {
  const path = usePathname();
  return (
    <nav className="mt-6 flex gap-1 overflow-x-auto border-b border-black/5">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} className={clsx("-mb-px whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold", path === t.href ? "border-brand-600 text-brand-700" : "border-transparent text-black/55 hover:text-ink")}>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
