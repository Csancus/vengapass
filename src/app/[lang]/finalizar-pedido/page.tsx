"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CreditCard, Gift, Lock } from "lucide-react";
import { PURCHASES_KEY, readPurchases, useCart, type PurchasedVoucher } from "@/components/cart";
import { useLang } from "@/components/lang";
import { eur } from "@/lib/format";
import { emailVouchers } from "@/app/actions/vouchers";

const T = {
  es: {
    nothing: "No hay nada que pagar", seeDeals: "Ver ofertas", title: "Finalizar pedido", yourData: "Tus datos",
    name: "Nombre y apellidos", email: "Email (aquí llega el bono)", phone: "Teléfono (opcional)", nif: "NIF para factura (opcional)",
    gift: "Es un regalo (bono sin precio)", giftName: "Nombre de quien lo recibe", giftMsg: "Mensaje (opcional)", giftPh: "¡Feliz cumpleaños!",
    pay: "Pago", payText: "Al pulsar «Pagar» se abre la pasarela segura de Stripe (tarjeta, Apple Pay, Google Pay).",
    demo: "Vista previa: el pago está simulado y no se cobra nada.",
    accept1: "He leído y acepto las ", terms: "condiciones generales de contratación", accept2: " y la ", privacy: "política de privacidad", accept3: ".",
    marketing: "Quiero recibir ofertas de Vengapass por email (opcional).",
    summary: "Resumen", total: "Total", processing: "Procesando…", payBtn: (a: string) => `Pagar ${a}`,
    secure: "Pago seguro procesado por Stripe · IGIC incluido",
  },
  en: {
    nothing: "Nothing to pay for", seeDeals: "See deals", title: "Checkout", yourData: "Your details",
    name: "Full name", email: "Email (your voucher is sent here)", phone: "Phone (optional)", nif: "Tax ID for invoice (optional)",
    gift: "This is a gift (voucher without price)", giftName: "Recipient's name", giftMsg: "Message (optional)", giftPh: "Happy birthday!",
    pay: "Payment", payText: "When you click “Pay”, the secure Stripe checkout opens (card, Apple Pay, Google Pay).",
    demo: "Preview: payment is simulated and nothing is charged.",
    accept1: "I have read and accept the ", terms: "general terms and conditions", accept2: " and the ", privacy: "privacy policy", accept3: ".",
    marketing: "I want to receive Vengapass deals by email (optional).",
    summary: "Summary", total: "Total", processing: "Processing…", payBtn: (a: string) => `Pay ${a}`,
    secure: "Secure payment processed by Stripe · IGIC (Canary Islands tax) included",
  },
};

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const code = () => {
  let c = "VP-";
  for (let i = 0; i < 8; i++) {
    if (i === 4) c += "-";
    c += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return c;
};

export default function Checkout() {
  const { items, total, clear, ready } = useCart();
  const router = useRouter();
  const { lang, href } = useLang();
  const t = T[lang];
  const [gift, setGift] = useState(false);
  const [paying, setPaying] = useState(false);

  if (!ready) return <div className="container-x py-20" />;
  if (!items.length)
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-extrabold">{t.nothing}</h1>
        <Link href={href("/tienda")} className="btn-primary mt-6">{t.seeDeals}</Link>
      </div>
    );

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setPaying(true);
    const orderId = `VP${Math.floor(20000 + Math.random() * 9999)}`;
    const now = new Date();
    const holder = gift ? String(fd.get("giftName") || fd.get("name")) : String(fd.get("name"));
    const created: PurchasedVoucher[] = items.flatMap((i) =>
      Array.from({ length: i.qty }, () => ({
        code: code(),
        orderId,
        offerId: i.offerId,
        title: i.title,
        vendor: i.vendor,
        image: i.image,
        price: i.price,
        holder,
        email: String(fd.get("email")),
        gift,
        purchasedAt: now.toISOString(),
        expiresAt: new Date(now.getTime() + 90 * 86400000).toISOString(),
      })),
    );
    // DEMO: simulates the Stripe Checkout round-trip.
    void emailVouchers(lang, created.map((v) => ({ code: v.code, orderId: v.orderId, title: v.title, holder: v.holder, email: v.email, purchasedAt: v.purchasedAt, expiresAt: v.expiresAt })));
    setTimeout(() => {
      localStorage.setItem(PURCHASES_KEY, JSON.stringify([...created, ...readPurchases()]));
      clear();
      router.push(`${href("/pedido-confirmado")}?pedido=${orderId}`);
    }, 1200);
  };

  return (
    <form onSubmit={submit} className="container-x grid gap-10 py-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6">
        <h1 className="text-3xl font-extrabold">{t.title}</h1>
        <section className="card grid gap-4 p-6 sm:grid-cols-2">
          <h2 className="font-bold sm:col-span-2">{t.yourData}</h2>
          <div><label className="label" htmlFor="name">{t.name}</label><input id="name" name="name" required className="input" autoComplete="name" /></div>
          <div><label className="label" htmlFor="email">{t.email}</label><input id="email" name="email" type="email" required className="input" autoComplete="email" /></div>
          <div><label className="label" htmlFor="phone">{t.phone}</label><input id="phone" name="phone" type="tel" className="input" autoComplete="tel" /></div>
          <div><label className="label" htmlFor="nif">{t.nif}</label><input id="nif" name="nif" className="input" /></div>
          <label className="flex items-center gap-3 rounded-2xl bg-mist p-4 text-sm font-semibold sm:col-span-2">
            <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} className="size-4 accent-brand-600" />
            <Gift className="size-4 text-magenta-500" /> {t.gift}
          </label>
          {gift && (
            <>
              <div><label className="label" htmlFor="giftName">{t.giftName}</label><input id="giftName" name="giftName" className="input" /></div>
              <div><label className="label" htmlFor="giftMsg">{t.giftMsg}</label><input id="giftMsg" name="giftMsg" className="input" placeholder={t.giftPh} /></div>
            </>
          )}
        </section>
        <section className="card p-6">
          <h2 className="flex items-center gap-2 font-bold"><CreditCard className="size-4" /> {t.pay}</h2>
          <p className="mt-2 text-sm text-black/60">{t.payText}</p>
          <p className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-800">{t.demo}</p>
          <label className="mt-4 flex items-start gap-2 text-xs text-black/60">
            <input type="checkbox" required className="mt-0.5" /> {t.accept1}<Link href={href("/condiciones-generales")} className="underline" target="_blank">{t.terms}</Link>{t.accept2}<Link href={href("/politica-de-privacidad")} className="underline" target="_blank">{t.privacy}</Link>{t.accept3}
          </label>
          <label className="mt-2 flex items-start gap-2 text-xs text-black/60">
            <input type="checkbox" className="mt-0.5" /> {t.marketing}
          </label>
        </section>
      </div>
      <aside className="lg:pt-14">
        <div className="card sticky top-32 p-6">
          <h2 className="font-bold">{t.summary}</h2>
          <ul className="mt-4 space-y-3">
            {items.map((i) => (
              <li key={i.offerId} className="flex items-center gap-3">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl"><Image src={i.image} alt="" fill sizes="48px" className="object-cover" /></span>
                <span className="min-w-0 flex-1 truncate text-sm">{i.qty} × {i.title}</span>
                <span className="text-sm font-semibold">{eur(i.price * i.qty, lang)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-black/5 pt-4 font-display text-xl font-extrabold"><span>{t.total}</span><span>{eur(total, lang)}</span></div>
          <button disabled={paying} className="btn-primary mt-6 w-full py-3.5 text-base">
            <Lock className="size-4" /> {paying ? t.processing : t.payBtn(eur(total, lang))}
          </button>
          <p className="mt-3 text-center text-xs text-black/45">{t.secure}</p>
        </div>
      </aside>
    </form>
  );
}
