"use client";

import { usePathname } from "next/navigation";
import { toEs } from "@/lib/i18n/paths";
import { SITE } from "@/lib/queries";
import type { Lang } from "@/lib/i18n/config";
import { useLang } from "./lang";

const MSG: Record<Lang, string> = {
  es: "Hola, tengo una pregunta sobre Vengapass",
  en: "Hi, I have a question about Vengapass",
  fr: "Bonjour, j’ai une question sur Vengapass",
  de: "Hallo, ich habe eine Frage zu Vengapass",
  it: "Ciao, ho una domanda su Vengapass",
  ru: "Здравствуйте, у меня вопрос о Vengapass",
};

/** Floating WhatsApp button. Until a number is configured (NEXT_PUBLIC_WHATSAPP) it opens the contact page. */
export function WhatsAppButton() {
  const { lang, t, href } = useLang();
  const path = usePathname();
  const es = toEs(path); // canonical Spanish path, whatever the language
  if (/^\/(carrito|finalizar-pedido)(\/|$)/.test(es)) return null;
  // Product pages have a sticky buy bar on mobile: sit above it.
  const lifted = es.startsWith("/producto/");
  const url = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(MSG[lang])}` : href("/contacto");
  return (
    <a
      href={url}
      target={SITE.whatsapp ? "_blank" : undefined}
      rel={SITE.whatsapp ? "noopener" : undefined}
      aria-label={t.whatsapp}
      title={t.whatsapp}
      className={`fixed right-5 z-40 ${lifted ? "bottom-24 lg:bottom-5" : "bottom-5"} grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lift transition hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#128c4b]`}
    >
      <svg viewBox="0 0 32 32" className="size-7" fill="currentColor" aria-hidden="true">
        <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3Zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.2-3.8 1.2 1.2-3.7-.3-.4a10.4 10.4 0 0 1-1.7-5.8C5.1 9.9 10 5.2 16 5.2s10.9 4.7 10.9 10.6S22 26.4 16 26.4Zm6-7.9c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.7 5.8 5.1 2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.1-.3-.2-.6-.3Z" />
      </svg>
    </a>
  );
}
