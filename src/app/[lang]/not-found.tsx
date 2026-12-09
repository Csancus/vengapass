"use client";

import Link from "next/link";
import { useLang } from "@/components/lang";

const T = {
  es: { h: "Esta página se fue de excursión", p: "Puede que la oferta haya terminado o que el enlace no sea correcto.", home: "Ir al inicio", shop: "Ver ofertas" },
  en: { h: "This page went on a day trip", p: "The deal may have ended or the link may be wrong.", home: "Go to home", shop: "See deals" },
  fr: { h: "Cette page est partie en excursion", p: "L’offre est peut-être terminée, ou le lien n’est pas correct.", home: "Retour à l’accueil", shop: "Voir les offres" },
  de: { h: "Diese Seite macht gerade einen Ausflug", p: "Das Angebot ist vielleicht abgelaufen oder der Link stimmt nicht.", home: "Zur Startseite", shop: "Angebote ansehen" },
  it: { h: "Questa pagina è andata in gita", p: "Forse l’offerta è terminata o il link non è corretto.", home: "Torna alla home", shop: "Vedi le offerte" },
  ru: { h: "Эта страница уехала на экскурсию", p: "Возможно, предложение закончилось или ссылка неверна.", home: "На главную", shop: "Смотреть предложения" },
};

export default function NotFound() {
  const { lang, href } = useLang();
  const t = T[lang];
  return (
    <div className="bg-grain flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="font-display text-8xl font-extrabold text-gradient">404</p>
      <h1 className="mt-2 text-2xl font-bold">{t.h}</h1>
      <p className="mt-2 text-black/60">{t.p}</p>
      <div className="mt-6 flex gap-3">
        <Link href={href("/")} className="btn-primary">{t.home}</Link>
        <Link href={href("/tienda")} className="btn-ghost">{t.shop}</Link>
      </div>
    </div>
  );
}
