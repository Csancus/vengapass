"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { useLang } from "@/components/lang";

const TABS = [
  { href: "/mi-cuenta", es: "Resumen", en: "Overview", fr: "Aperçu", de: "Übersicht", it: "Riepilogo", ru: "Обзор" },
  { href: "/mi-cuenta/bonos", es: "Mis bonos", en: "My vouchers", fr: "Mes bons", de: "Meine Gutscheine", it: "I miei buoni", ru: "Мои купоны" },
  { href: "/mi-cuenta/pedidos", es: "Pedidos", en: "Orders", fr: "Commandes", de: "Bestellungen", it: "Ordini", ru: "Заказы" },
  { href: "/mi-cuenta/perfil", es: "Perfil", en: "Profile", fr: "Profil", de: "Profil", it: "Profilo", ru: "Профиль" },
];

export function AccountTabs() {
  const path = usePathname();
  const { lang, href } = useLang();
  return (
    <nav className="mt-6 flex gap-1 overflow-x-auto border-b border-black/5">
      {TABS.map((t) => (
        <Link key={t.href} href={href(t.href)} className={clsx("-mb-px whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold", path === href(t.href) ? "border-brand-600 text-brand-700" : "border-transparent text-black/55 hover:text-ink")}>
          {t[lang]}
        </Link>
      ))}
    </nav>
  );
}
