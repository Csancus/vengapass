"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { useLang } from "./lang";

/**
 * Cookie consent with Google Consent Mode v2.
 * Only shown when an optional tracker is configured (NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_ADS_ID / NEXT_PUBLIC_META_PIXEL_ID).
 * Without trackers the site sets only strictly necessary cookies, so no banner is needed.
 * Both buttons do what they say: "Reject" keeps every optional tag denied.
 */
const GA = process.env.NEXT_PUBLIC_GA_ID ?? "";
const ADS = process.env.NEXT_PUBLIC_ADS_ID ?? "";
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
const KEY = "vp_consent";
const OPEN_EVENT = "vp-open-consent";
export const hasTrackers = !!(GA || ADS || PIXEL);

type Choice = "granted" | "denied";

const T = {
  es: {
    text: "Usamos cookies propias necesarias para que la web funcione. Con tu permiso, también cookies de Google y Meta para medir visitas y anuncios.",
    more: "Más información",
    accept: "Aceptar",
    reject: "Rechazar",
  },
  en: {
    text: "We use our own cookies that the site needs to work. With your permission, we also use Google and Meta cookies to measure visits and ads.",
    more: "More information",
    accept: "Accept",
    reject: "Reject",
  },
  fr: {
    text: "Nous utilisons nos propres cookies, nécessaires au fonctionnement du site. Avec votre accord, nous utilisons aussi des cookies de Google et de Meta pour mesurer l’audience et l’efficacité de nos publicités.",
    more: "En savoir plus",
    accept: "Accepter",
    reject: "Refuser",
  },
  de: {
    text: "Wir verwenden eigene Cookies, die für den Betrieb der Website notwendig sind. Mit deiner Zustimmung nutzen wir außerdem Cookies von Google und Meta, um Besuche und Werbung zu messen.",
    more: "Mehr erfahren",
    accept: "Akzeptieren",
    reject: "Ablehnen",
  },
  it: {
    text: "Usiamo cookie tecnici nostri, necessari al funzionamento del sito. Con il tuo consenso, usiamo anche cookie di Google e Meta per misurare le visite e l'efficacia degli annunci.",
    more: "Maggiori informazioni",
    accept: "Accetta",
    reject: "Rifiuta",
  },
  ru: {
    text: "Мы используем собственные cookie, необходимые для работы сайта. С вашего согласия мы также используем cookie Google и Meta для учёта посещений и рекламы.",
    more: "Подробнее",
    accept: "Принять",
    reject: "Отклонить",
  },
};

function readChoice(): Choice | null {
  const m = document.cookie.match(/(?:^|; )vp_consent=(granted|denied)/);
  return (m?.[1] as Choice) ?? null;
}

function apply(choice: Choice) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
  w.gtag?.("consent", "update", { ad_storage: choice, ad_user_data: choice, ad_personalization: choice, analytics_storage: choice });
  if (choice === "granted") w.fbq?.("consent", "grant");
}

export function openConsent() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function ConsentBanner() {
  const { lang, href } = useLang();
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);

  useEffect(() => {
    if (!hasTrackers) return;
    const c = readChoice();
    /* eslint-disable react-hooks/set-state-in-effect -- read consent cookie once on mount */
    setChoice(c);
    if (!c) setOpen(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  if (!hasTrackers) return null;

  const decide = (c: Choice) => {
    document.cookie = `${KEY}=${c}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    setChoice(c);
    setOpen(false);
    apply(c);
  };
  const t = T[lang];
  const granted = choice === "granted";

  return (
    <>
      {/* Consent Mode v2 defaults: everything denied until the visitor accepts. */}
      <Script id="consent-default" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});var m=document.cookie.match(/(?:^|; )vp_consent=granted/);if(m)gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});`}
      </Script>
      {(GA || ADS) && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA || ADS}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`gtag('js',new Date());${GA ? `gtag('config','${GA}');` : ""}${ADS ? `gtag('config','${ADS}');` : ""}`}
          </Script>
        </>
      )}
      {PIXEL && granted && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}
        </Script>
      )}
      {open && (
        <div role="dialog" aria-live="polite" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-3xl bg-white p-5 shadow-lift ring-1 ring-black/10 sm:p-6">
          <p className="text-sm leading-relaxed text-black/75">
            {t.text}{" "}
            <Link href={href("/politica-de-cookies-ue")} className="font-semibold text-brand-600 underline underline-offset-2">
              {t.more}
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => decide("denied")} className="btn-ghost flex-1 py-2.5">
              {t.reject}
            </button>
            <button type="button" onClick={() => decide("granted")} className="btn-primary flex-1 py-2.5">
              {t.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsLink({ className, label }: { className?: string; label: string }) {
  if (!hasTrackers) return null;
  return (
    <button type="button" onClick={openConsent} className={className}>
      {label}
    </button>
  );
}
