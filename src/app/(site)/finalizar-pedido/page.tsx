"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CreditCard, Gift, Lock } from "lucide-react";
import { PURCHASES_KEY, readPurchases, useCart, type PurchasedVoucher } from "@/components/cart";
import { eur } from "@/lib/format";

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
  const [gift, setGift] = useState(false);
  const [paying, setPaying] = useState(false);

  if (!ready) return <div className="container-x py-20" />;
  if (!items.length)
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-extrabold">No hay nada que pagar</h1>
        <Link href="/tienda" className="btn-primary mt-6">Ver ofertas</Link>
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
    setTimeout(() => {
      localStorage.setItem(PURCHASES_KEY, JSON.stringify([...created, ...readPurchases()]));
      clear();
      router.push(`/pedido-confirmado?pedido=${orderId}`);
    }, 1200);
  };

  return (
    <form onSubmit={submit} className="container-x grid gap-10 py-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6">
        <h1 className="text-3xl font-extrabold">Finalizar pedido</h1>
        <section className="card grid gap-4 p-6 sm:grid-cols-2">
          <h2 className="font-bold sm:col-span-2">Tus datos</h2>
          <div><label className="label" htmlFor="name">Nombre y apellidos</label><input id="name" name="name" required className="input" autoComplete="name" /></div>
          <div><label className="label" htmlFor="email">Email (aquí llega el bono)</label><input id="email" name="email" type="email" required className="input" autoComplete="email" /></div>
          <div><label className="label" htmlFor="phone">Teléfono (opcional)</label><input id="phone" name="phone" type="tel" className="input" autoComplete="tel" /></div>
          <div><label className="label" htmlFor="nif">NIF para factura (opcional)</label><input id="nif" name="nif" className="input" /></div>
          <label className="flex items-center gap-3 rounded-2xl bg-mist p-4 text-sm font-semibold sm:col-span-2">
            <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} className="size-4 accent-brand-600" />
            <Gift className="size-4 text-magenta-500" /> Es un regalo (bono sin precio)
          </label>
          {gift && (
            <>
              <div><label className="label" htmlFor="giftName">Nombre de quien lo recibe</label><input id="giftName" name="giftName" className="input" /></div>
              <div><label className="label" htmlFor="giftMsg">Mensaje (opcional)</label><input id="giftMsg" name="giftMsg" className="input" placeholder="¡Feliz cumpleaños!" /></div>
            </>
          )}
        </section>
        <section className="card p-6">
          <h2 className="flex items-center gap-2 font-bold"><CreditCard className="size-4" /> Pago</h2>
          <p className="mt-2 text-sm text-black/60">Al pulsar «Pagar» se abre la pasarela segura de Stripe (tarjeta, Apple Pay, Google Pay).</p>
          <p className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-800">Vista previa: el pago está simulado y no se cobra nada.</p>
          <label className="mt-4 flex items-start gap-2 text-xs text-black/60">
            <input type="checkbox" required className="mt-0.5" /> He leído y acepto las <Link href="/condiciones-generales" className="underline" target="_blank">condiciones generales de contratación</Link>.
          </label>
          <label className="mt-2 flex items-start gap-2 text-xs text-black/60">
            <input type="checkbox" className="mt-0.5" /> Quiero recibir ofertas de Vengapass por email (opcional).
          </label>
        </section>
      </div>
      <aside className="lg:pt-14">
        <div className="card sticky top-32 p-6">
          <h2 className="font-bold">Resumen</h2>
          <ul className="mt-4 space-y-3">
            {items.map((i) => (
              <li key={i.offerId} className="flex items-center gap-3">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl"><Image src={i.image} alt="" fill sizes="48px" className="object-cover" /></span>
                <span className="min-w-0 flex-1 truncate text-sm">{i.qty} × {i.title}</span>
                <span className="text-sm font-semibold">{eur(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-black/5 pt-4 font-display text-xl font-extrabold"><span>Total</span><span>{eur(total)}</span></div>
          <button disabled={paying} className="btn-primary mt-6 w-full py-3.5 text-base">
            <Lock className="size-4" /> {paying ? "Procesando…" : `Pagar ${eur(total)}`}
          </button>
          <p className="mt-3 text-center text-xs text-black/45">Pago seguro procesado por Stripe · IGIC incluido</p>
        </div>
      </aside>
    </form>
  );
}
