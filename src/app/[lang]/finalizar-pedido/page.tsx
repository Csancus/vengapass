"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { CreditCard, Gift, Lock, Tag, X } from "lucide-react";
import { PURCHASES_KEY, readPurchases, useCart, type PurchasedVoucher } from "@/components/cart";
import { useLang } from "@/components/lang";
import { eur } from "@/lib/format";
import { placeOrder, quoteCoupon, type QuoteResult } from "@/app/actions/checkout";

const T = {
  es: {
    nothing: "No hay nada que pagar", seeDeals: "Ver ofertas", title: "Finalizar pedido", yourData: "Tus datos",
    name: "Nombre y apellidos", email: "Email (aquí llega el bono)", phone: "Teléfono (opcional)", nif: "NIF para factura (opcional)",
    gift: "Es un regalo (bono sin precio)", giftName: "Nombre de quien lo recibe", giftMsg: "Mensaje (opcional)", giftPh: "¡Feliz cumpleaños!",
    namePh: "Ana García Pérez", emailPh: "ana@ejemplo.com", phonePh: "+34 600 123 456", nifPh: "12345678Z", giftNamePh: "Laura",
    pay: "Pago", payText: "Al pulsar «Pagar» se abre la pasarela segura de Stripe (tarjeta, Apple Pay, Google Pay).",
    demo: "Vista previa: el pago está simulado y no se cobra nada.",
    accept1: "He leído y acepto las ", terms: "condiciones generales de contratación", accept2: " y la ", privacy: "política de privacidad", accept3: ".",
    marketing: "Quiero recibir ofertas de Vengapass por email (opcional).",
    summary: "Resumen", total: "Total", processing: "Procesando…", payBtn: (a: string) => `Pagar ${a}`,
    secure: "Pago seguro procesado por Stripe · IGIC incluido",
    coupon: "¿Tienes un cupón?", couponPh: "CÓDIGO", apply: "Aplicar", subtotal: "Subtotal", discount: "Descuento", remove: "Quitar cupón",
    cancelled: "Has cancelado el pago. Tu carrito sigue aquí: puedes intentarlo de nuevo.",
    errors: {
      not_found: "Este cupón no existe.", inactive: "Este cupón ya no está activo.", not_started: "Este cupón todavía no es válido.", expired: "Este cupón ha caducado.",
      used_up: "Este cupón ya se ha agotado.", not_applicable: "Este cupón no vale para los productos del carrito.", min_amount: "Compra mínima para este cupón:",
      invalid: "Revisa tus datos y el carrito.", rate: "Demasiados intentos. Espera unos minutos.", payment: "No se ha podido abrir el pago. Inténtalo de nuevo.", soldout: "Una de las ofertas se ha agotado. Revisa el carrito.", coupon: "El cupón ya no es válido.",
    } as Record<string, string>,
  },
  en: {
    nothing: "Nothing to pay for", seeDeals: "See deals", title: "Checkout", yourData: "Your details",
    name: "Full name", email: "Email (your voucher is sent here)", phone: "Phone (optional)", nif: "Tax ID for invoice (optional)",
    gift: "This is a gift (voucher without price)", giftName: "Recipient's name", giftMsg: "Message (optional)", giftPh: "Happy birthday!",
    namePh: "Jane Smith", emailPh: "jane@example.com", phonePh: "+44 7700 900123", nifPh: "12345678Z", giftNamePh: "Sarah",
    pay: "Payment", payText: "When you click “Pay”, the secure Stripe checkout opens (card, Apple Pay, Google Pay).",
    demo: "Preview: payment is simulated and nothing is charged.",
    accept1: "I have read and accept the ", terms: "general terms and conditions", accept2: " and the ", privacy: "privacy policy", accept3: ".",
    marketing: "I want to receive Vengapass deals by email (optional).",
    summary: "Summary", total: "Total", processing: "Processing…", payBtn: (a: string) => `Pay ${a}`,
    secure: "Secure payment processed by Stripe · IGIC (Canary Islands tax) included",
    coupon: "Got a coupon?", couponPh: "CODE", apply: "Apply", subtotal: "Subtotal", discount: "Discount", remove: "Remove coupon",
    cancelled: "You cancelled the payment. Your cart is still here: you can try again.",
    errors: {
      not_found: "This coupon does not exist.", inactive: "This coupon is no longer active.", not_started: "This coupon is not valid yet.", expired: "This coupon has expired.",
      used_up: "This coupon has been used up.", not_applicable: "This coupon does not apply to the items in your cart.", min_amount: "Minimum spend for this coupon:",
      invalid: "Please check your details and the cart.", rate: "Too many attempts. Please wait a few minutes.", payment: "We could not open the payment. Please try again.", soldout: "One of the deals has sold out. Please check your cart.", coupon: "The coupon is no longer valid.",
    } as Record<string, string>,
  },
  fr: {
    nothing: "Rien à payer", seeDeals: "Voir les offres", title: "Finaliser la commande", yourData: "Vos coordonnées",
    name: "Nom et prénom", email: "E-mail (votre bon sera envoyé ici)", phone: "Téléphone (facultatif)", nif: "N° fiscal pour la facture (facultatif)",
    gift: "C’est un cadeau (bon sans le prix)", giftName: "Nom du destinataire", giftMsg: "Message (facultatif)", giftPh: "Joyeux anniversaire !",
    namePh: "Marie Dupont", emailPh: "marie@exemple.fr", phonePh: "+33 6 12 34 56 78", nifPh: "12345678Z", giftNamePh: "Julie",
    pay: "Paiement", payText: "En cliquant sur « Payer », la page de paiement sécurisée Stripe s’ouvre (carte, Apple Pay, Google Pay).",
    demo: "Aperçu : le paiement est simulé et rien n’est débité.",
    accept1: "J’ai lu et j’accepte les ", terms: "conditions générales de vente", accept2: " et la ", privacy: "politique de confidentialité", accept3: ".",
    marketing: "Je souhaite recevoir les offres Vengapass par e-mail (facultatif).",
    summary: "Récapitulatif", total: "Total", processing: "Traitement en cours…", payBtn: (a: string) => `Payer ${a}`,
    secure: "Paiement sécurisé par Stripe · IGIC (taxe des Canaries) inclus",
    coupon: "Vous avez un code promo ?", couponPh: "CODE", apply: "Appliquer", subtotal: "Sous-total", discount: "Remise", remove: "Retirer le code promo",
    cancelled: "Vous avez annulé le paiement. Votre panier est toujours là : vous pouvez réessayer.",
    errors: {
      not_found: "Ce code promo n’existe pas.", inactive: "Ce code promo n’est plus actif.", not_started: "Ce code promo n’est pas encore valable.", expired: "Ce code promo a expiré.",
      used_up: "Ce code promo est épuisé.", not_applicable: "Ce code promo ne s’applique pas aux articles de votre panier.", min_amount: "Montant minimum pour ce code promo :",
      invalid: "Vérifiez vos coordonnées et votre panier.", rate: "Trop de tentatives. Patientez quelques minutes.", payment: "La page de paiement n’a pas pu s’ouvrir. Réessayez.", soldout: "Une des offres est épuisée. Vérifiez votre panier.", coupon: "Le code promo n’est plus valable.",
    } as Record<string, string>,
  },
  de: {
    nothing: "Nichts zu bezahlen", seeDeals: "Angebote ansehen", title: "Kasse", yourData: "Deine Daten",
    name: "Vor- und Nachname", email: "E-Mail (hierhin senden wir den Gutschein)", phone: "Telefon (optional)", nif: "Steuernummer für die Rechnung (optional)",
    gift: "Das ist ein Geschenk (Gutschein ohne Preis)", giftName: "Name der beschenkten Person", giftMsg: "Nachricht (optional)", giftPh: "Alles Gute zum Geburtstag!",
    namePh: "Anna Müller", emailPh: "anna@beispiel.de", phonePh: "+49 151 23456789", nifPh: "12345678Z", giftNamePh: "Laura",
    pay: "Zahlung", payText: "Wenn du auf „Bezahlen“ klickst, öffnet sich die sichere Zahlungsseite von Stripe (Karte, Apple Pay, Google Pay).",
    demo: "Vorschau: Die Zahlung ist simuliert, es wird nichts abgebucht.",
    accept1: "Ich habe die ", terms: "Allgemeinen Geschäftsbedingungen", accept2: " und die ", privacy: "Datenschutzerklärung", accept3: " gelesen und akzeptiere sie.",
    marketing: "Ich möchte Vengapass-Angebote per E-Mail erhalten (optional).",
    summary: "Übersicht", total: "Gesamt", processing: "Wird bearbeitet…", payBtn: (a: string) => `${a} bezahlen`,
    secure: "Sichere Zahlung über Stripe · inkl. IGIC (kanarische Steuer)",
    coupon: "Hast du einen Rabattcode?", couponPh: "CODE", apply: "Einlösen", subtotal: "Zwischensumme", discount: "Rabatt", remove: "Code entfernen",
    cancelled: "Du hast die Zahlung abgebrochen. Dein Warenkorb ist noch da – du kannst es gleich noch einmal versuchen.",
    errors: {
      not_found: "Dieser Code existiert nicht.", inactive: "Dieser Code ist nicht mehr aktiv.", not_started: "Dieser Code ist noch nicht gültig.", expired: "Dieser Code ist abgelaufen.",
      used_up: "Dieser Code ist bereits aufgebraucht.", not_applicable: "Dieser Code gilt nicht für die Artikel in deinem Warenkorb.", min_amount: "Mindestbestellwert für diesen Code:",
      invalid: "Bitte prüf deine Daten und den Warenkorb.", rate: "Zu viele Versuche. Bitte warte ein paar Minuten.", payment: "Die Zahlungsseite konnte nicht geöffnet werden. Bitte versuch es noch einmal.", soldout: "Eines der Angebote ist ausverkauft. Bitte prüfen Sie den Warenkorb.", coupon: "Der Code ist nicht mehr gültig.",
    } as Record<string, string>,
  },
  it: {
    nothing: "Niente da pagare", seeDeals: "Vedi le offerte", title: "Completa l'ordine", yourData: "I tuoi dati",
    name: "Nome e cognome", email: "Email (qui riceverai il buono)", phone: "Telefono (facoltativo)", nif: "Codice fiscale o NIF per la fattura (facoltativo)",
    gift: "È un regalo (buono senza prezzo)", giftName: "Nome del destinatario", giftMsg: "Messaggio (facoltativo)", giftPh: "Buon compleanno!",
    namePh: "Giulia Rossi", emailPh: "giulia@esempio.it", phonePh: "+39 312 345 6789", nifPh: "12345678Z", giftNamePh: "Laura",
    pay: "Pagamento", payText: "Cliccando su «Paga» si apre la pagina di pagamento sicura di Stripe (carta, Apple Pay, Google Pay).",
    demo: "Anteprima: il pagamento è simulato e non viene addebitato nulla.",
    accept1: "Ho letto e accetto le ", terms: "condizioni generali di contratto", accept2: " e l'", privacy: "informativa sulla privacy", accept3: ".",
    marketing: "Voglio ricevere le offerte di Vengapass via email (facoltativo).",
    summary: "Riepilogo", total: "Totale", processing: "Elaborazione in corso…", payBtn: (a: string) => `Paga ${a}`,
    secure: "Pagamento sicuro gestito da Stripe · IGIC (imposta delle Canarie) inclusa",
    coupon: "Hai un coupon?", couponPh: "CODICE", apply: "Applica", subtotal: "Subtotale", discount: "Sconto", remove: "Rimuovi coupon",
    cancelled: "Hai annullato il pagamento. Il tuo carrello è ancora qui: puoi riprovare.",
    errors: {
      not_found: "Questo coupon non esiste.", inactive: "Questo coupon non è più attivo.", not_started: "Questo coupon non è ancora valido.", expired: "Questo coupon è scaduto.",
      used_up: "Questo coupon è esaurito.", not_applicable: "Questo coupon non vale per i prodotti nel carrello.", min_amount: "Spesa minima per questo coupon:",
      invalid: "Controlla i tuoi dati e il carrello.", rate: "Troppi tentativi. Aspetta qualche minuto.", payment: "Non siamo riusciti ad aprire la pagina di pagamento. Riprova.", soldout: "Una delle offerte è esaurita. Controlla il carrello.", coupon: "Il coupon non è più valido.",
    } as Record<string, string>,
  },
  ru: {
    nothing: "Нечего оплачивать", seeDeals: "Смотреть предложения", title: "Оформление заказа", yourData: "Ваши данные",
    name: "Имя и фамилия", email: "E-mail (сюда придёт купон)", phone: "Телефон (необязательно)", nif: "Налоговый номер (NIF) для счёта (необязательно)",
    gift: "Это подарок (купон без цены)", giftName: "Имя получателя", giftMsg: "Пожелание (необязательно)", giftPh: "С днём рождения!",
    namePh: "Анна Иванова", emailPh: "anna@example.com", phonePh: "+7 912 345-67-89", nifPh: "12345678Z", giftNamePh: "Мария",
    pay: "Оплата", payText: "После нажатия «Оплатить» откроется защищённая страница оплаты Stripe (карта, Apple Pay, Google Pay).",
    demo: "Предпросмотр: оплата имитируется, деньги не списываются.",
    accept1: "Я прочитал(а) и принимаю ", terms: "общие условия договора", accept2: " и ", privacy: "политику конфиденциальности", accept3: ".",
    marketing: "Хочу получать предложения Vengapass по e-mail (необязательно).",
    summary: "Ваш заказ", total: "Итого", processing: "Обработка…", payBtn: (a: string) => `Оплатить ${a}`,
    secure: "Безопасная оплата через Stripe · IGIC (налог Канарских островов) включён",
    coupon: "Есть промокод?", couponPh: "КОД", apply: "Применить", subtotal: "Сумма", discount: "Скидка", remove: "Удалить промокод",
    cancelled: "Оплата отменена. Корзина сохранена — можно попробовать ещё раз.",
    errors: {
      not_found: "Такого промокода не существует.", inactive: "Этот промокод больше не активен.", not_started: "Этот промокод ещё не действует.", expired: "Срок действия промокода истёк.",
      used_up: "Лимит использований промокода исчерпан.", not_applicable: "Этот промокод не распространяется на товары в корзине.", min_amount: "Минимальная сумма заказа для этого промокода:",
      invalid: "Проверьте свои данные и корзину.", rate: "Слишком много попыток. Подождите несколько минут.", payment: "Не удалось открыть оплату. Попробуйте ещё раз.", soldout: "Одно из предложений закончилось. Проверьте корзину.", coupon: "Промокод больше не действует.",
    } as Record<string, string>,
  },
};

export default function Page() {
  return (
    <Suspense fallback={<div className="container-x py-20" />}>
      <Checkout />
    </Suspense>
  );
}

function Checkout() {
  const { items, total, clear, ready } = useCart();
  const router = useRouter();
  const cancelled = useSearchParams().get("cancelado") === "1";
  const { lang, href } = useLang();
  const t = T[lang];
  const [gift, setGift] = useState(false);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [quote, setQuote] = useState<Extract<QuoteResult, { ok: true }> | null>(null);
  const [quotedFor, setQuotedFor] = useState("");
  const [couponMsg, setCouponMsg] = useState("");
  const [checking, setChecking] = useState(false);
  const cartKey = items.map((i) => `${i.offerId}x${i.qty}`).join(",");
  // A coupon quote is only valid for the cart it was computed for.
  const q = quote && quotedFor === cartKey ? quote : null;
  const errText = (r: { error: string; minAmount?: number }) =>
    r.error === "min_amount" && r.minAmount ? `${t.errors.min_amount} ${eur(r.minAmount, lang)}` : (t.errors[r.error] ?? t.errors.invalid);

  if (!ready) return <div className="container-x py-20" />;
  if (!items.length)
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-extrabold">{t.nothing}</h1>
        <Link href={href("/tienda")} className="btn-primary mt-6">{t.seeDeals}</Link>
      </div>
    );

  const applyCoupon = async () => {
    if (!code.trim()) return;
    setChecking(true);
    setCouponMsg("");
    const r = await quoteCoupon(code, items.map((i) => ({ offerId: i.offerId, qty: i.qty }))).catch(() => null);
    setChecking(false);
    if (r?.ok) {
      setQuote(r);
      setQuotedFor(cartKey);
    } else {
      setQuote(null);
      setCouponMsg(r ? errText(r) : t.errors.invalid);
    }
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setPaying(true);
    setError("");
    const r = await placeOrder({
      lang,
      items: items.map((i) => ({ offerId: i.offerId, qty: i.qty })),
      coupon: q?.code,
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      nif: String(fd.get("nif") ?? ""),
      gift,
      giftName: String(fd.get("giftName") ?? ""),
      giftMessage: String(fd.get("giftMsg") ?? ""),
      marketing: fd.get("marketing") === "on",
      terms: fd.get("terms") === "on",
    }).catch(() => null);
    if (!r || !r.ok) {
      setPaying(false);
      setError(r ? (r.error === "coupon" && r.couponError ? errText({ error: r.couponError }) : t.errors[r.error]) : t.errors.payment);
      if (r?.error === "coupon") setQuote(null);
      return;
    }
    if (r.vouchers) {
      // Copy for this browser (guest checkout): the confirmation page and "Mis bonos" read it.
      const copy: PurchasedVoucher[] = r.vouchers.map((v) => ({ ...v, email: String(fd.get("email") ?? "") }));
      localStorage.setItem(PURCHASES_KEY, JSON.stringify([...copy, ...readPurchases().filter((p) => p.orderId !== r.orderId)]));
      clear();
      router.push(r.redirect);
    } else {
      // Stripe Checkout: the cart is emptied on the confirmation page once the payment is confirmed.
      window.location.assign(r.redirect);
    }
  };

  const shown = q ? q.total : total;

  return (
    <form onSubmit={submit} className="container-x grid gap-10 py-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6">
        <h1 className="text-3xl font-extrabold">{t.title}</h1>
        {cancelled && <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">{t.cancelled}</p>}
        <section className="card grid gap-4 p-6 sm:grid-cols-2">
          <h2 className="font-bold sm:col-span-2">{t.yourData}</h2>
          <div><label className="label" htmlFor="name">{t.name}</label><input id="name" name="name" required className="input" autoComplete="name" placeholder={t.namePh} /></div>
          <div><label className="label" htmlFor="email">{t.email}</label><input id="email" name="email" type="email" required className="input" autoComplete="email" placeholder={t.emailPh} /></div>
          <div><label className="label" htmlFor="phone">{t.phone}</label><input id="phone" name="phone" type="tel" className="input" autoComplete="tel" placeholder={t.phonePh} /></div>
          <div><label className="label" htmlFor="nif">{t.nif}</label><input id="nif" name="nif" className="input" placeholder={t.nifPh} /></div>
          <label className="flex items-center gap-3 rounded-2xl bg-mist p-4 text-sm font-semibold sm:col-span-2">
            <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} className="size-4 accent-brand-600" />
            <Gift className="size-4 text-magenta-500" /> {t.gift}
          </label>
          {gift && (
            <>
              <div><label className="label" htmlFor="giftName">{t.giftName}</label><input id="giftName" name="giftName" className="input" placeholder={t.giftNamePh} /></div>
              <div><label className="label" htmlFor="giftMsg">{t.giftMsg}</label><input id="giftMsg" name="giftMsg" className="input" placeholder={t.giftPh} /></div>
            </>
          )}
        </section>
        <section className="card p-6">
          <h2 className="flex items-center gap-2 font-bold"><CreditCard className="size-4" /> {t.pay}</h2>
          <p className="mt-2 text-sm text-black/60">{t.payText}</p>
          {process.env.NEXT_PUBLIC_STRIPE_LIVE !== "1" && <p className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-xs text-amber-800">{t.demo}</p>}
          <label className="mt-4 flex items-start gap-2 text-xs text-black/60">
            <input type="checkbox" name="terms" required className="mt-0.5" /> {t.accept1}<Link href={href("/condiciones-generales")} className="underline" target="_blank">{t.terms}</Link>{t.accept2}<Link href={href("/politica-de-privacidad")} className="underline" target="_blank">{t.privacy}</Link>{t.accept3}
          </label>
          <label className="mt-2 flex items-start gap-2 text-xs text-black/60">
            <input type="checkbox" name="marketing" className="mt-0.5" /> {t.marketing}
          </label>
        </section>
      </div>
      <aside className="lg:pt-14">
        <div className="card sticky top-32 p-6">
          <h2 className="font-bold">{t.summary}</h2>
          <ul className="mt-4 space-y-3">
            {items.map((i) => (
              <li key={i.offerId} className="flex items-center gap-3">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-xl"><Image src={i.image} alt="" fill sizes="48px" className="object-cover" /></span>
                <span className="min-w-0 flex-1 truncate text-sm">{i.qty} × {i.title}</span>
                <span className="text-sm font-semibold">{eur(i.price * i.qty, lang)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-black/5 pt-4">
            {q ? (
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                <span className="flex items-center gap-1.5 font-semibold"><Tag className="size-4" /> {q.code}</span>
                <button type="button" onClick={() => { setQuote(null); setCode(""); }} aria-label={t.remove} className="rounded-full p-1 hover:bg-emerald-100"><X className="size-4" /></button>
              </div>
            ) : (
              <>
                <label htmlFor="coupon" className="label">{t.coupon}</label>
                <div className="flex gap-2">
                  <input
                    id="coupon"
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        void applyCoupon();
                      }
                    }}
                    placeholder={t.couponPh}
                    className="input min-w-0 flex-1 font-mono uppercase"
                    autoComplete="off"
                  />
                  <button type="button" onClick={() => void applyCoupon()} disabled={checking || !code.trim()} className="btn-ghost shrink-0">{t.apply}</button>
                </div>
                {couponMsg && <p role="alert" className="mt-2 text-xs font-semibold text-red-600">{couponMsg}</p>}
              </>
            )}
          </div>
          {q && (
            <div className="mt-4 space-y-1 text-sm">
              <div className="flex justify-between"><span>{t.subtotal}</span><span>{eur(q.subtotal, lang)}</span></div>
              <div className="flex justify-between font-semibold text-emerald-700"><span>{t.discount}</span><span>-{eur(q.discount, lang)}</span></div>
            </div>
          )}
          <div className="mt-4 flex justify-between border-t border-black/5 pt-4 font-display text-xl font-extrabold"><span>{t.total}</span><span>{eur(shown, lang)}</span></div>
          {error && <p role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
          <button disabled={paying} className="btn-primary mt-6 w-full py-3.5 text-base">
            <Lock className="size-4" /> {paying ? t.processing : t.payBtn(eur(shown, lang))}
          </button>
          <p className="mt-3 text-center text-xs text-black/45">{t.secure}</p>
        </div>
      </aside>
    </form>
  );
}
