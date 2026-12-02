"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readPurchases } from "@/components/cart";
import { VoucherCard, type VoucherView } from "@/components/voucher-card";
import { Empty } from "@/components/ui";

/** Server-seeded vouchers + the ones bought in this browser during the demo. */
export function VoucherList({ seed, limit }: { seed: VoucherView[]; limit?: number }) {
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
      <Empty title="Todavía no tienes bonos">
        <Link href="/tienda" className="font-semibold text-brand-600">Descubre las ofertas →</Link>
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
