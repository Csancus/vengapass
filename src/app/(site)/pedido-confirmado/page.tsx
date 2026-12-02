"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { readPurchases, type PurchasedVoucher } from "@/components/cart";
import { VoucherCard } from "@/components/voucher-card";

function Confirmation() {
  const id = useSearchParams().get("pedido");
  const [list, setList] = useState<PurchasedVoucher[] | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage read after mount
    setList(readPurchases().filter((p) => p.orderId === id));
  }, [id]);
  if (!list) return <div className="container-x py-20" />;
  return (
    <div className="container-x max-w-3xl py-12">
      <div className="text-center">
        <CheckCircle2 className="mx-auto size-16 text-emerald-500" />
        <h1 className="mt-4 text-4xl font-extrabold">¡Gracias por tu compra!</h1>
        <p className="mt-2 text-black/60">Pedido <b>{id}</b>. Hemos enviado {list.length > 1 ? "tus bonos" : "tu bono"} a <b>{list[0]?.email}</b>.</p>
      </div>
      <div className="mt-10 space-y-4">
        {list.map((v) => (
          <VoucherCard key={v.code} v={v} />
        ))}
      </div>
      <div className="mt-10 rounded-3xl bg-mist p-6 text-sm text-black/65">
        <p className="flex items-center gap-2 font-bold text-ink"><Mail className="size-4" /> Siguiente paso</p>
        <p className="mt-2">Reserva con el negocio dando tu número de pedido. El día del servicio, enseña el código o el QR. No compartas el código antes.</p>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/mi-cuenta/bonos" className="btn-primary">Ver mis bonos</Link>
        <Link href="/tienda" className="btn-ghost">Seguir explorando</Link>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="container-x py-20" />}>
      <Confirmation />
    </Suspense>
  );
}
