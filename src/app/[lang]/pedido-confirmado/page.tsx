"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { readPurchases, type PurchasedVoucher } from "@/components/cart";
import { useLang } from "@/components/lang";
import { VoucherCard } from "@/components/voucher-card";

const T = {
  es: {
    thanks: "¡Gracias por tu compra!", order: "Pedido", sent: (n: number) => (n > 1 ? "Hemos enviado tus bonos a" : "Hemos enviado tu bono a"),
    next: "Siguiente paso", nextText: "Reserva con el negocio dando tu número de pedido. El día del servicio, enseña el código o el QR. No compartas el código antes.",
    mine: "Ver mis bonos", keep: "Seguir explorando",
  },
  en: {
    thanks: "Thank you for your purchase!", order: "Order", sent: (n: number) => (n > 1 ? "We have sent your vouchers to" : "We have sent your voucher to"),
    next: "Next step", nextText: "Book with the business by giving your order number. On the day, show the code or the QR. Do not share the code beforehand.",
    mine: "See my vouchers", keep: "Keep exploring",
  },
};

function Confirmation() {
  const id = useSearchParams().get("pedido");
  const { lang, href } = useLang();
  const t = T[lang];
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
        <h1 className="mt-4 text-4xl font-extrabold">{t.thanks}</h1>
        <p className="mt-2 text-black/60">{t.order} <b>{id}</b>. {t.sent(list.length)} <b>{list[0]?.email}</b>.</p>
      </div>
      <div className="mt-10 space-y-4">
        {list.map((v) => (
          <VoucherCard key={v.code} v={v} />
        ))}
      </div>
      <div className="mt-10 rounded-3xl bg-mist p-6 text-sm text-black/65">
        <p className="flex items-center gap-2 font-bold text-ink"><Mail className="size-4" /> {t.next}</p>
        <p className="mt-2">{t.nextText}</p>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={href("/mi-cuenta/bonos")} className="btn-primary">{t.mine}</Link>
        <Link href={href("/tienda")} className="btn-ghost">{t.keep}</Link>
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
