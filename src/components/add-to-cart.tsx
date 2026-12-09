"use client";

import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Offer } from "@/lib/types";
import { useCart } from "./cart";
import { toast } from "./toast";
import { useLang } from "./lang";

export function AddToCartButton({ offer, vendorName, compact }: { offer: Offer; vendorName: string; compact?: boolean }) {
  const { t, href } = useLang();
  const { add } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const item = { offerId: offer.id, slug: offer.slug, title: offer.shortTitle, vendor: vendorName, image: offer.images[0], price: offer.price };

  if (compact)
    return (
      <button
        aria-label={t.addToCartAria(offer.shortTitle)}
        onClick={() => {
          add(item);
          toast(t.added);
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
          <button aria-label={t.less} className="grid size-10 place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            <Minus className="size-4" />
          </button>
          <span className="w-6 text-center font-semibold tabular-nums">{qty}</span>
          <button aria-label={t.more} className="grid size-10 place-items-center" onClick={() => setQty((q) => Math.min(10, q + 1))}>
            <Plus className="size-4" />
          </button>
        </div>
        <button
          className="btn-ghost flex-1 py-3"
          onClick={() => {
            add(item, qty);
            toast(t.addedQty(qty, offer.shortTitle));
          }}
        >
          <ShoppingBag className="size-4" /> {t.add}
        </button>
      </div>
      <button
        className="btn-primary w-full py-3.5 text-base"
        onClick={() => {
          add(item, qty);
          router.push(href("/finalizar-pedido"));
        }}
      >
        {t.buyNow}
      </button>
    </div>
  );
}

export function BuyNowButton({ offer, vendorName }: { offer: Offer; vendorName: string }) {
  const { t, href } = useLang();
  const { add } = useCart();
  const router = useRouter();
  return (
    <button
      className="btn-primary"
      data-testid="buy-now"
      onClick={() => {
        add({ offerId: offer.id, slug: offer.slug, title: offer.shortTitle, vendor: vendorName, image: offer.images[0], price: offer.price });
        router.push(href("/finalizar-pedido"));
      }}
    >
      {t.buy}
    </button>
  );
}
