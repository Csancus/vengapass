"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart";
import { eur } from "@/lib/format";

export default function CartPage() {
  const { items, total, setQty, remove, ready } = useCart();
  if (!ready) return <div className="container-x py-20" />;
  if (!items.length)
    return (
      <div className="container-x flex flex-col items-center py-24 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-mist"><ShoppingBag className="size-8 text-black/40" /></span>
        <h1 className="mt-6 text-3xl font-extrabold">Tu carrito está vacío</h1>
        <p className="mt-2 text-black/55">Descubre las mejores ofertas de Tenerife.</p>
        <Link href="/tienda" className="btn-primary mt-6">Volver a la tienda</Link>
      </div>
    );
  return (
    <div className="container-x grid gap-10 py-10 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <h1 className="text-3xl font-extrabold">Tu carrito</h1>
        <ul className="mt-6 divide-y divide-black/5 rounded-3xl ring-1 ring-black/5">
          {items.map((i) => (
            <li key={i.offerId} className="flex gap-4 p-4">
              <Link href={`/producto/${i.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-2xl">
                <Image src={i.image} alt={i.title} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/producto/${i.slug}`} className="font-display font-bold hover:text-brand-600">{i.title}</Link>
                <span className="text-xs text-black/50">{i.vendor}</span>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center rounded-full ring-1 ring-black/10">
                    <button aria-label="Menos" className="grid size-8 place-items-center" onClick={() => setQty(i.offerId, i.qty - 1)}><Minus className="size-3.5" /></button>
                    <span className="w-6 text-center text-sm font-semibold">{i.qty}</span>
                    <button aria-label="Más" className="grid size-8 place-items-center" onClick={() => setQty(i.offerId, i.qty + 1)}><Plus className="size-3.5" /></button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg font-bold">{eur(i.price * i.qty)}</span>
                    <button aria-label="Eliminar" onClick={() => remove(i.offerId)} className="text-black/40 hover:text-red-600"><Trash2 className="size-4" /></button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <aside className="lg:pt-14">
        <div className="card p-6">
          <div className="flex justify-between text-sm"><span>Subtotal</span><span>{eur(total)}</span></div>
          <div className="mt-2 flex justify-between text-sm text-black/50"><span>IGIC</span><span>Incluido</span></div>
          <div className="mt-4 flex justify-between border-t border-black/5 pt-4 font-display text-xl font-extrabold"><span>Total</span><span>{eur(total)}</span></div>
          <Link href="/finalizar-pedido" className="btn-primary mt-6 w-full py-3.5 text-base">Finalizar compra</Link>
          <Link href="/tienda" className="mt-3 block text-center text-sm font-semibold text-brand-600">Seguir comprando</Link>
        </div>
      </aside>
    </div>
  );
}
