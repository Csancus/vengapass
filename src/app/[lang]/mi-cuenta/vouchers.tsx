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
};

/** Server-seeded vouchers + the ones bought in this browser during the demo. */
export function VoucherList({ seed, limit }: { seed: VoucherView[]; limit?: number }) {
  const { lang, href } = useLang();
  const t = T[lang];
  const [local, setLocal] = useState<VoucherView[]>([]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage read after mount
    setLocal(readPurchases().map((p) => ({ ...p, status: "activo" as const })));
  }, []);
  const order = { activo: 0, canjeado: 1, caducado: 2, reembolsado: 3 };
  const all = [...local, ...seed].sort((a, b) => order[a.status ?? "activo"] - order[b.status ?? "activo"]);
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
