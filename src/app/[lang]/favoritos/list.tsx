"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useFavorites } from "@/components/favorites";
import { OfferGrid } from "@/components/offer-card";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import type { Offer } from "@/lib/types";

const T = {
  es: { emptyH: "Todavía no tienes favoritos", emptyP: "Toca el corazón de cualquier oferta para guardarla aquí.", browse: "Ver ofertas" },
  en: { emptyH: "No favourites yet", emptyP: "Tap the heart on any deal to save it here.", browse: "Browse deals" },
  fr: { emptyH: "Pas encore de favoris", emptyP: "Touchez le cœur d'une offre pour l'enregistrer ici.", browse: "Voir les offres" },
  de: { emptyH: "Noch keine Favoriten", emptyP: "Tippen Sie bei einem Angebot auf das Herz, um es hier zu speichern.", browse: "Angebote ansehen" },
  it: { emptyH: "Non hai ancora preferiti", emptyP: "Tocca il cuore su qualsiasi offerta per salvarla qui.", browse: "Vedi le offerte" },
  ru: { emptyH: "В избранном пока пусто", emptyP: "Нажмите на сердечко у любого предложения, чтобы сохранить его здесь.", browse: "Смотреть предложения" },
};

export function FavoritesList({ offers, lang }: { offers: Offer[]; lang: Lang }) {
  const { ids, ready } = useFavorites();
  if (!ready) return <div className="h-40 animate-pulse rounded-3xl bg-mist" />;
  const list = offers.filter((o) => ids.includes(o.id));
  if (!list.length)
    return (
      <div className="rounded-3xl border border-dashed border-black/15 p-10 text-center">
        <Heart className="mx-auto size-8 text-magenta-500" />
        <p className="mt-3 font-display text-lg font-bold">{T[lang].emptyH}</p>
        <p className="mt-1 text-sm text-black/55">{T[lang].emptyP}</p>
        <Link href={lp(lang, "/tienda")} className="btn-primary mt-5">
          {T[lang].browse}
        </Link>
      </div>
    );
  return <OfferGrid offers={list} lang={lang} />;
}
