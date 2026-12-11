"use client";

import Link from "next/link";
import { useLang } from "@/components/lang";

// Shown when a server component throws (e.g. a database timeout): localized, with a retry instead of a bare error page.
const T = {
  es: { h: "Algo no ha ido bien", p: "No hemos podido cargar esta página. Vuelve a intentarlo en unos segundos.", retry: "Reintentar", home: "Ir al inicio" },
  en: { h: "Something went wrong", p: "We could not load this page. Please try again in a few seconds.", retry: "Try again", home: "Go to home" },
  fr: { h: "Un problème est survenu", p: "Impossible de charger cette page. Réessayez dans quelques secondes.", retry: "Réessayer", home: "Retour à l'accueil" },
  de: { h: "Etwas ist schiefgelaufen", p: "Diese Seite konnte nicht geladen werden. Bitte versuchen Sie es in ein paar Sekunden erneut.", retry: "Erneut versuchen", home: "Zur Startseite" },
  it: { h: "Qualcosa è andato storto", p: "Non siamo riusciti a caricare questa pagina. Riprova tra qualche secondo.", retry: "Riprova", home: "Torna alla home" },
  ru: { h: "Что-то пошло не так", p: "Не удалось загрузить страницу. Попробуйте ещё раз через несколько секунд.", retry: "Повторить", home: "На главную" },
};

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { lang, href } = useLang();
  const t = T[lang];
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">{t.h}</h1>
      <p className="mt-2 text-black/60">{t.p}</p>
      <div className="mt-6 flex gap-3">
        <button type="button" onClick={reset} className="btn-primary">{t.retry}</button>
        <Link href={href("/")} className="btn-ghost">{t.home}</Link>
      </div>
    </div>
  );
}
