"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart";
import { useLang } from "@/components/lang";
import { eur } from "@/lib/format";

const T = {
  es: {
    empty: "Tu carrito está vacío", discover: "Descubre las mejores ofertas de Tenerife.", back: "Volver a la tienda",
    title: "Tu carrito", less: "Menos", more: "Más", remove: "Eliminar", subtotal: "Subtotal", igic: "IGIC", included: "Incluido",
    total: "Total", checkout: "Finalizar compra", keep: "Seguir comprando",
  },
  en: {
    empty: "Your cart is empty", discover: "Discover the best deals in Tenerife.", back: "Back to the shop",
    title: "Your cart", less: "Less", more: "More", remove: "Remove", subtotal: "Subtotal", igic: "IGIC (Canary Islands tax)", included: "Included",
    total: "Total", checkout: "Checkout", keep: "Keep shopping",
  },
  fr: {
    empty: "Votre panier est vide", discover: "Découvrez les meilleures offres de Tenerife.", back: "Retour à la boutique",
    title: "Votre panier", less: "Moins", more: "Plus", remove: "Supprimer", subtotal: "Sous-total", igic: "IGIC (taxe des Canaries)", included: "Inclus",
    total: "Total", checkout: "Passer commande", keep: "Continuer mes achats",
  },
  de: {
    empty: "Ihr Warenkorb ist leer", discover: "Entdecken Sie die besten Angebote auf Teneriffa.", back: "Zurück zum Shop",
    title: "Ihr Warenkorb", less: "Weniger", more: "Mehr", remove: "Entfernen", subtotal: "Zwischensumme", igic: "IGIC (kanarische Steuer)", included: "Inklusive",
    total: "Gesamt", checkout: "Zur Kasse", keep: "Weiter einkaufen",
  },
  it: {
    empty: "Il tuo carrello è vuoto", discover: "Scopri le migliori offerte di Tenerife.", back: "Torna al negozio",
    title: "Il tuo carrello", less: "Meno", more: "Più", remove: "Rimuovi", subtotal: "Subtotale", igic: "IGIC (imposta delle Canarie)", included: "Inclusa",
    total: "Totale", checkout: "Vai alla cassa", keep: "Continua a fare acquisti",
  },
  ru: {
    empty: "Ваша корзина пуста", discover: "Откройте для себя лучшие предложения на Тенерифе.", back: "Вернуться в магазин",
    title: "Ваша корзина", less: "Меньше", more: "Больше", remove: "Удалить", subtotal: "Сумма", igic: "IGIC (налог Канарских островов)", included: "Включён",
    total: "Итого", checkout: "Оформить заказ", keep: "Продолжить покупки",
  },
};

export default function CartPage() {
  const { items, total, setQty, remove, ready } = useCart();
  const { lang, href } = useLang();
  const t = T[lang];
  if (!ready) return <div className="container-x py-20" />;
  if (!items.length)
    return (
      <div className="container-x flex flex-col items-center py-24 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-mist"><ShoppingBag className="size-8 text-black/40" /></span>
        <h1 className="mt-6 text-3xl font-extrabold">{t.empty}</h1>
        <p className="mt-2 text-black/55">{t.discover}</p>
        <Link href={href("/tienda")} className="btn-primary mt-6">{t.back}</Link>
      </div>
    );
  return (
    <div className="container-x grid gap-10 py-10 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <h1 className="text-3xl font-extrabold">{t.title}</h1>
        <ul className="mt-6 divide-y divide-black/5 rounded-3xl ring-1 ring-black/5">
          {items.map((i) => (
            <li key={i.offerId} className="flex gap-4 p-4">
              <Link href={href(`/producto/${i.slug}`)} className="relative size-24 shrink-0 overflow-hidden rounded-2xl">
                <Image src={i.image} alt={i.title} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={href(`/producto/${i.slug}`)} className="font-display font-bold hover:text-brand-600">{i.title}</Link>
                <span className="text-xs text-black/50">{i.vendor}</span>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center rounded-full ring-1 ring-black/10">
                    <button aria-label={t.less} className="grid size-8 place-items-center" onClick={() => setQty(i.offerId, i.qty - 1)}><Minus className="size-3.5" /></button>
                    <span className="w-6 text-center text-sm font-semibold">{i.qty}</span>
                    <button aria-label={t.more} className="grid size-8 place-items-center" onClick={() => setQty(i.offerId, i.qty + 1)}><Plus className="size-3.5" /></button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg font-bold">{eur(i.price * i.qty, lang)}</span>
                    <button aria-label={t.remove} onClick={() => remove(i.offerId)} className="text-black/40 hover:text-red-600"><Trash2 className="size-4" /></button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <aside className="lg:pt-14">
        <div className="card p-6">
          <div className="flex justify-between text-sm"><span>{t.subtotal}</span><span>{eur(total, lang)}</span></div>
          <div className="mt-2 flex justify-between text-sm text-black/50"><span>{t.igic}</span><span>{t.included}</span></div>
          <div className="mt-4 flex justify-between border-t border-black/5 pt-4 font-display text-xl font-extrabold"><span>{t.total}</span><span>{eur(total, lang)}</span></div>
          <Link href={href("/finalizar-pedido")} className="btn-primary mt-6 w-full py-3.5 text-base">{t.checkout}</Link>
          <Link href={href("/tienda")} className="mt-3 block text-center text-sm font-semibold text-brand-600">{t.keep}</Link>
        </div>
      </aside>
    </div>
  );
}
