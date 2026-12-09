"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readPurchases } from "@/components/cart";
import { useLang } from "@/components/lang";
import { VoucherCard, type VoucherView } from "@/components/voucher-card";
import { Empty } from "@/components/ui";

const T = {
  es: { empty: "Todavía no tienes bonos", discover: "Descubre las ofertas →" },
  en: { empty: "You have no vouchers yet", discover: "Discover the deals →" },
  fr: { empty: "Vous n'avez pas encore de bons", discover: "Découvrir les offres →" },
  de: { empty: "Sie haben noch keine Gutscheine", discover: "Angebote entdecken →" },
  it: { empty: "Non hai ancora buoni", discover: "Scopri le offerte →" },
  ru: { empty: "У вас пока нет купонов", discover: "Смотреть предложения →" },
};

/** Server-seeded vouchers + the ones bought in this browser during the demo. */
export function VoucherList({ seed, limit }: { seed: VoucherView[]; limit?: number }) {
  const { lang, href } = useLang();
  const t = T[lang];
  const [local, setLocal] = useState<VoucherView[]>([]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage read after mount
    setLocal(
      readPurchases().map((p) => {
        const st = p.status ?? "activo";
        return { ...p, status: st === "activo" && new Date(p.expiresAt).getTime() < Date.now() ? "caducado" : st };
      }),
    );
  }, []);
  const order = { activo: 0, canjeado: 1, caducado: 2, reembolsado: 3 };
  // Server list wins; the browser copy only adds vouchers the server does not know (guest purchases).
  const known = new Set(seed.map((v) => v.code));
  const all = [...local.filter((v) => !known.has(v.code)), ...seed].sort((a, b) => order[a.status ?? "activo"] - order[b.status ?? "activo"]);
  const list = limit ? all.slice(0, limit) : all;
  if (!list.length)
    return (
      <Empty title={t.empty}>
        <Link href={href("/tienda")} className="font-semibold text-brand-600">{t.discover}</Link>
      </Empty>
    );
  return (
    <div className="space-y-4">
      {list.map((v) => (
        <VoucherCard key={v.code} v={v} />
      ))}
    </div>
  );
}
