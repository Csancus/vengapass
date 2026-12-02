"use client";

import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Offer } from "@/lib/types";
import { useCart } from "./cart";
import { toast } from "./toast";

export function AddToCartButton({ offer, vendorName, compact }: { offer: Offer; vendorName: string; compact?: boolean }) {
  const { add } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const item = { offerId: offer.id, slug: offer.slug, title: offer.shortTitle, vendor: vendorName, image: offer.images[0], price: offer.price };

  if (compact)
    return (
      <button
        aria-label={`Añadir ${offer.shortTitle} al carrito`}
        onClick={() => {
          add(item);
          toast("Añadido al carrito");
        }}
        className="grid size-10 place-items-center rounded-full bg-brand-600 text-white shadow-md shadow-brand-600/30 transition hover:bg-magenta-500"
      >
        <ShoppingBag className="size-4" />
      </button>
    );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center rounded-full ring-1 ring-black/10">
          <button aria-label="Menos" className="grid size-10 place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            <Minus className="size-4" />
          </button>
          <span className="w-6 text-center font-semibold tabular-nums">{qty}</span>
          <button aria-label="Más" className="grid size-10 place-items-center" onClick={() => setQty((q) => Math.min(10, q + 1))}>
            <Plus className="size-4" />
          </button>
        </div>
        <button
          className="btn-ghost flex-1 py-3"
          onClick={() => {
            add(item, qty);
            toast(`${qty} × ${offer.shortTitle} en el carrito`);
          }}
        >
          <ShoppingBag className="size-4" /> Añadir
        </button>
      </div>
      <button
        className="btn-primary w-full py-3.5 text-base"
        onClick={() => {
          add(item, qty);
          router.push("/finalizar-pedido");
        }}
      >
        Comprar ahora
      </button>
    </div>
  );
}

export function BuyNowButton({ offer, vendorName }: { offer: Offer; vendorName: string }) {
  const { add } = useCart();
  const router = useRouter();
  return (
    <button
      className="btn-primary"
      onClick={() => {
        add({ offerId: offer.id, slug: offer.slug, title: offer.shortTitle, vendor: vendorName, image: offer.images[0], price: offer.price });
        router.push("/finalizar-pedido");
      }}
    >
      Comprar
    </button>
  );
}
