"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle2, Loader2, Mail, XCircle } from "lucide-react";
import { PURCHASES_KEY, readPurchases, useCart, type PurchasedVoucher } from "@/components/cart";
import { useLang } from "@/components/lang";
import { VoucherCard } from "@/components/voucher-card";
import { orderConfirmation } from "@/app/actions/checkout";

const T = {
  es: {
    thanks: "¡Gracias por tu compra!", order: "Pedido", sent: (n: number) => (n > 1 ? "Hemos enviado tus bonos a" : "Hemos enviado tu bono a"),
    next: "Siguiente paso", nextText: "Reserva con el negocio dando tu número de pedido. El día del servicio, enseña el código o el QR. No compartas el código antes.",
    mine: "Ver mis bonos", keep: "Seguir explorando",
    waiting: "Confirmando el pago…", waitingText: "Esto tarda unos segundos. No cierres esta página.",
    failed: "El pago no se ha completado", failedText: "No se ha hecho ningún cargo. Puedes volver a intentarlo desde el carrito.", cart: "Volver al carrito",
  },
  en: {
    thanks: "Thank you for your purchase!", order: "Order", sent: (n: number) => (n > 1 ? "We have sent your vouchers to" : "We have sent your voucher to"),
    next: "Next step", nextText: "Book with the business by giving your order number. On the day, show the code or the QR. Do not share the code beforehand.",
    mine: "See my vouchers", keep: "Keep exploring",
    waiting: "Confirming your payment…", waitingText: "This takes a few seconds. Please keep this page open.",
    failed: "The payment was not completed", failedText: "You have not been charged. You can try again from your cart.", cart: "Back to cart",
  },
};

type State = { status: string; email: string; list: PurchasedVoucher[] };

function Confirmation() {
  const sp = useSearchParams();
  const id = sp.get("pedido");
  const key = sp.get("k") ?? "";
  const { lang, href } = useLang();
  const { clear } = useCart();
  const t = T[lang];
  const [st, setSt] = useState<State | null>(null);

  useEffect(() => {
    let alive = true;
    let tries = 0;
    const local = readPurchases().filter((p) => p.orderId === id);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage read after mount
    if (local.length) setSt({ status: "pagado", email: local[0].email, list: local });
    if (!id || !key) {
      if (!local.length) setSt({ status: "pagado", email: "", list: [] });
      return;
    }
    const load = async () => {
      const r = await orderConfirmation(id, key, lang).catch(() => null);
      if (!alive) return;
      if (!r) {
        if (!local.length) setSt({ status: "pagado", email: "", list: [] });
        return;
      }
      if (r.status === "pagado") {
        const list: PurchasedVoucher[] = r.vouchers.map((v) => ({ ...v, email: r.email }));
        // Keep a copy in this browser so "Mis bonos" shows them for guest buyers too.
        localStorage.setItem(PURCHASES_KEY, JSON.stringify([...list, ...readPurchases().filter((p) => p.orderId !== id)]));
        clear();
        setSt({ status: "pagado", email: r.email, list });
      } else if (r.status === "pendiente" && tries++ < 30) {
        setSt({ status: "pendiente", email: r.email, list: [] });
        setTimeout(load, 2000);
      } else setSt({ status: r.status === "pendiente" ? "pendiente" : "fallido", email: r.email, list: [] });
    };
    void load();
    return () => {
      alive = false;
    };
  }, [id, key, lang, clear]);

  if (!st) return <div className="container-x py-20" />;
  if (st.status === "pendiente")
    return (
      <div className="container-x max-w-xl py-24 text-center">
        <Loader2 className="mx-auto size-12 animate-spin text-brand-600" />
        <h1 className="mt-4 text-3xl font-extrabold">{t.waiting}</h1>
        <p className="mt-2 text-black/60">{t.waitingText}</p>
      </div>
    );
  if (st.status === "fallido")
    return (
      <div className="container-x max-w-xl py-24 text-center">
        <XCircle className="mx-auto size-16 text-red-500" />
        <h1 className="mt-4 text-3xl font-extrabold">{t.failed}</h1>
        <p className="mt-2 text-black/60">{t.failedText}</p>
        <Link href={href("/carrito")} className="btn-primary mt-6">{t.cart}</Link>
      </div>
    );
  const list = st.list;
  return (
    <div className="container-x max-w-3xl py-12">
      <div className="text-center">
        <CheckCircle2 className="mx-auto size-16 text-emerald-500" />
        <h1 className="mt-4 text-4xl font-extrabold">{t.thanks}</h1>
        <p className="mt-2 text-black/60">{t.order} <b>{id}</b>. {t.sent(list.length)} <b>{st.email || list[0]?.email}</b>.</p>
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
