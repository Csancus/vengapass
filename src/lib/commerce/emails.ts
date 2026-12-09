import "server-only";
import { deliver, notify } from "@/lib/email/notify";
import { renderReviewEmail } from "@/lib/email/review-email";
import { unsubToken } from "@/lib/email/send";
import { firstName } from "@/lib/email/templates";
import { list as listRecords } from "@/lib/partners/store";
import { vendorOwner } from "@/lib/partners/lifecycle";
import { SITE, getOfferById, getVendor } from "@/lib/queries";
import { LOCALE, isLang, type Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import type { Order, Voucher } from "@/lib/types";
import { invoicePdfPath, reviewQuery, voucherPdfPath } from "./access";

const d = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(LOCALE[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "Atlantic/Canary" });
const money = (n: number, lang: Lang) => n.toLocaleString(LOCALE[lang], { style: "currency", currency: "EUR" });

/** Buyer e-mails, one block per language (complete for every language: the order's lang picks it). */
const MAIL: Record<
  Lang,
  {
    orderId: string; date: string; code: string; validUntil: string; voucherPdf: string; invoice: string; myVouchers: string;
    voucherSubject: (id: string) => string; voucherHeading: string; howTo: string; atBusiness: string;
    expirySubject: (date: string) => string; expiryHeading: string; theBusiness: string;
    expiryBody: (x: { title: string; vendor: string; date: string; orderId: string; phone?: string; code: string; pdf: string }) => string;
    refundSubject: (id: string) => string; refundHeading: string; refundCard: string; refundManual: string;
    refundBody: (x: { id: string; amount: string; codes: string; how: string }) => string;
  }
> = {
  es: {
    orderId: "ID DE COMPRA", date: "FECHA", code: "CÓDIGO DE CANJE", validUntil: "Válido hasta", voucherPdf: "Bono en PDF", invoice: "Factura", myVouchers: "Ver mis bonos",
    voucherSubject: (id) => `Tu código VENGA!PASS · pedido ${id}`,
    voucherHeading: "Tu código VENGA!PASS",
    howTo: "INSTRUCCIONES DE USO\nPara reservar con el establecimiento, indica solo la ID y la fecha de compra.",
    atBusiness: "Cuando llegues al establecimiento presenta este email o el bono de tu cuenta, impreso o en el teléfono. Entrega el código de canje únicamente al establecimiento en el momento de usar tu Vengapass.",
    expirySubject: (date) => `Tu bono caduca el ${date}`,
    expiryHeading: "Tu bono VENGA!PASS caduca pronto",
    theBusiness: "el establecimiento",
    expiryBody: (x) => `Hola {{nombre}}:\n\ntu bono de «${x.title}» en ${x.vendor} es válido hasta el ${x.date}. Reserva ya con el establecimiento indicando tu ID de compra ${x.orderId} y la fecha de compra${x.phone ? ` (teléfono ${x.phone})` : ""}.\n\nCódigo de canje: ${x.code}\nBono en PDF: ${x.pdf}\n\nLos bonos caducados no se pueden usar ni reembolsar.`,
    refundSubject: (id) => `Reembolso de tu pedido ${id}`,
    refundHeading: "Hemos reembolsado tu pedido",
    refundCard: "El dinero vuelve a la tarjeta con la que pagaste; según tu banco puede tardar de 5 a 10 días en verse.",
    refundManual: "Si necesitamos algún dato para devolverte el dinero, te escribiremos.",
    refundBody: (x) => `Hola {{nombre}}:\n\nhemos reembolsado tu pedido VENGA!PASS ${x.id} (${x.amount}). Estos bonos quedan anulados y ya no se pueden usar:\n\n${x.codes}\n\n${x.how}\n\nSi tienes cualquier duda, responde a este email.`,
  },
  en: {
    orderId: "ORDER ID", date: "DATE", code: "REDEMPTION CODE", validUntil: "Valid until", voucherPdf: "Voucher PDF", invoice: "Invoice", myVouchers: "See my vouchers",
    voucherSubject: (id) => `Your VENGA!PASS voucher · order ${id}`,
    voucherHeading: "Your VENGA!PASS code",
    howTo: "HOW TO USE IT\nTo book with the business, give them only the order ID and the purchase date.",
    atBusiness: "When you arrive, show this email or the voucher in your account (printed or on your phone). Give the redemption code only to the business when you use your Vengapass.",
    expirySubject: (date) => `Your voucher expires on ${date}`,
    expiryHeading: "Your VENGA!PASS voucher expires soon",
    theBusiness: "the business",
    expiryBody: (x) => `Hi {{nombre}},\n\nyour voucher for “${x.title}” at ${x.vendor} is valid until ${x.date}. Book now with the business giving them your order ID ${x.orderId} and the purchase date${x.phone ? ` (phone ${x.phone})` : ""}.\n\nRedemption code: ${x.code}\nVoucher PDF: ${x.pdf}\n\nExpired vouchers cannot be used or refunded.`,
    refundSubject: (id) => `Refund of your order ${id}`,
    refundHeading: "We have refunded your order",
    refundCard: "The money goes back to the card you paid with; depending on your bank it can take 5–10 days to show.",
    refundManual: "We will contact you if we need any detail to send you the money.",
    refundBody: (x) => `Hi {{nombre}},\n\nwe have refunded your VENGA!PASS order ${x.id} (${x.amount}). These vouchers are cancelled and can no longer be used:\n\n${x.codes}\n\n${x.how}\n\nIf you have any questions, just reply to this email.`,
  },
  fr: {
    orderId: "N° DE COMMANDE", date: "DATE", code: "CODE D’UTILISATION", validUntil: "Valable jusqu’au", voucherPdf: "Bon en PDF", invoice: "Facture", myVouchers: "Voir mes bons",
    voucherSubject: (id) => `Votre bon VENGA!PASS · commande ${id}`,
    voucherHeading: "Votre code VENGA!PASS",
    howTo: "MODE D’EMPLOI\nPour réserver, il vous suffit d’indiquer à l’établissement le numéro et la date de votre commande.",
    atBusiness: "Sur place, présentez cet e-mail ou le bon disponible dans votre compte, imprimé ou sur votre téléphone. Ne communiquez le code d’utilisation qu’à l’établissement, au moment d’utiliser votre Vengapass.",
    expirySubject: (date) => `Votre bon expire le ${date}`,
    expiryHeading: "Votre bon VENGA!PASS expire bientôt",
    theBusiness: "l’établissement",
    expiryBody: (x) => `Bonjour {{nombre}},\n\nvotre bon « ${x.title} » chez ${x.vendor} est valable jusqu’au ${x.date}. Réservez dès maintenant auprès de l’établissement en indiquant votre numéro de commande ${x.orderId} et la date d’achat${x.phone ? ` (téléphone ${x.phone})` : ""}.\n\nCode d’utilisation : ${x.code}\nBon en PDF : ${x.pdf}\n\nUn bon expiré ne peut être ni utilisé ni remboursé.`,
    refundSubject: (id) => `Remboursement de votre commande ${id}`,
    refundHeading: "Votre commande a été remboursée",
    refundCard: "Le montant est recrédité sur la carte utilisée pour le paiement ; selon votre banque, comptez 5 à 10 jours.",
    refundManual: "Si nous avons besoin d’informations complémentaires pour vous rembourser, nous vous contacterons.",
    refundBody: (x) => `Bonjour {{nombre}},\n\nnous avons remboursé votre commande VENGA!PASS ${x.id} (${x.amount}). Ces bons sont annulés et ne peuvent plus être utilisés :\n\n${x.codes}\n\n${x.how}\n\nPour toute question, répondez simplement à cet e-mail.`,
  },
  de: {
    orderId: "BESTELLNUMMER", date: "DATUM", code: "EINLÖSECODE", validUntil: "Gültig bis", voucherPdf: "Gutschein als PDF", invoice: "Rechnung", myVouchers: "Meine Gutscheine",
    voucherSubject: (id) => `Dein VENGA!PASS-Gutschein · Bestellung ${id}`,
    voucherHeading: "Dein VENGA!PASS-Code",
    howTo: "SO FUNKTIONIERT’S\nBei der Reservierung nennst du nur die Bestellnummer und das Kaufdatum.",
    atBusiness: "Zeig vor Ort diese E-Mail oder den Gutschein aus deinem Konto vor – ausgedruckt oder auf dem Handy. Den Einlösecode gibst du erst beim Einlösen und nur an den Anbieter weiter.",
    expirySubject: (date) => `Dein Gutschein läuft am ${date} ab`,
    expiryHeading: "Dein VENGA!PASS-Gutschein läuft bald ab",
    theBusiness: "dem Anbieter",
    expiryBody: (x) => `Hallo {{nombre}},\n\ndein Gutschein „${x.title}“ bei ${x.vendor} ist noch bis zum ${x.date} gültig. Reservier jetzt beim Anbieter unter Angabe deiner Bestellnummer ${x.orderId} und des Kaufdatums${x.phone ? ` (Telefon ${x.phone})` : ""}.\n\nEinlösecode: ${x.code}\nGutschein als PDF: ${x.pdf}\n\nAbgelaufene Gutscheine können weder eingelöst noch erstattet werden.`,
    refundSubject: (id) => `Erstattung deiner Bestellung ${id}`,
    refundHeading: "Wir haben deine Bestellung erstattet",
    refundCard: "Das Geld geht auf die Karte zurück, mit der du bezahlt hast. Je nach Bank kann es 5–10 Tage dauern, bis du es siehst.",
    refundManual: "Falls wir für die Rückzahlung noch Angaben brauchen, melden wir uns bei dir.",
    refundBody: (x) => `Hallo {{nombre}},\n\nwir haben deine VENGA!PASS-Bestellung ${x.id} (${x.amount}) erstattet. Diese Gutscheine sind storniert und können nicht mehr eingelöst werden:\n\n${x.codes}\n\n${x.how}\n\nBei Fragen antworte einfach auf diese E-Mail.`,
  },
  it: {
    orderId: "ID ORDINE", date: "DATA", code: "CODICE DI RISCATTO", validUntil: "Valido fino al", voucherPdf: "Buono in PDF", invoice: "Fattura", myVouchers: "Vedi i miei buoni",
    voucherSubject: (id) => `Il tuo buono VENGA!PASS · ordine ${id}`,
    voucherHeading: "Il tuo codice VENGA!PASS",
    howTo: "COME USARLO\nPer prenotare, ti basta comunicare al locale l'ID e la data dell'ordine.",
    atBusiness: "Sul posto, mostra questa e-mail o il buono che trovi nel tuo account, stampato o sul telefono. Comunica il codice di riscatto solo al locale, al momento di usare il tuo Vengapass.",
    expirySubject: (date) => `Il tuo buono scade il ${date}`,
    expiryHeading: "Il tuo buono VENGA!PASS scade a breve",
    theBusiness: "il locale",
    expiryBody: (x) => `Ciao {{nombre}},\n\nil tuo buono «${x.title}» presso ${x.vendor} è valido fino al ${x.date}. Prenota subito con il locale indicando l'ID ordine ${x.orderId} e la data d'acquisto${x.phone ? ` (telefono ${x.phone})` : ""}.\n\nCodice di riscatto: ${x.code}\nBuono in PDF: ${x.pdf}\n\nI buoni scaduti non si possono usare né rimborsare.`,
    refundSubject: (id) => `Rimborso del tuo ordine ${id}`,
    refundHeading: "Abbiamo rimborsato il tuo ordine",
    refundCard: "Il rimborso arriva sulla carta con cui hai pagato; a seconda della banca, possono volerci 5-10 giorni.",
    refundManual: "Se ci servono altri dati per il rimborso, ti scriveremo noi.",
    refundBody: (x) => `Ciao {{nombre}},\n\nabbiamo rimborsato il tuo ordine VENGA!PASS ${x.id} (${x.amount}). Questi buoni sono annullati e non si possono più usare:\n\n${x.codes}\n\n${x.how}\n\nPer qualsiasi dubbio, rispondi pure a questa e-mail.`,
  },
  ru: {
    orderId: "НОМЕР ЗАКАЗА", date: "ДАТА", code: "КОД ПОГАШЕНИЯ", validUntil: "Действует до", voucherPdf: "Купон в PDF", invoice: "Счёт", myVouchers: "Мои купоны",
    voucherSubject: (id) => `Ваш купон VENGA!PASS · заказ ${id}`,
    voucherHeading: "Ваш код VENGA!PASS",
    howTo: "КАК ИСПОЛЬЗОВАТЬ\nПри бронировании сообщите заведению только номер и дату заказа.",
    atBusiness: "На месте покажите это письмо или купон из личного кабинета — распечатанный или на телефоне. Код погашения сообщайте только заведению и только когда пользуетесь купоном.",
    expirySubject: (date) => `Срок действия вашего купона истекает ${date}`,
    expiryHeading: "Срок действия купона VENGA!PASS скоро истечёт",
    theBusiness: "заведении",
    expiryBody: (x) => `Здравствуйте, {{nombre}}!\n\nВаш купон «${x.title}» в ${x.vendor} действует до ${x.date}. Забронируйте визит уже сейчас, указав номер заказа ${x.orderId} и дату покупки${x.phone ? ` (телефон ${x.phone})` : ""}.\n\nКод погашения: ${x.code}\nКупон в PDF: ${x.pdf}\n\nПросроченные купоны нельзя ни использовать, ни вернуть.`,
    refundSubject: (id) => `Возврат средств по заказу ${id}`,
    refundHeading: "Мы вернули деньги за ваш заказ",
    refundCard: "Деньги вернутся на карту, которой вы платили; в зависимости от банка зачисление может занять 5–10 дней.",
    refundManual: "Если для возврата нам понадобятся дополнительные данные, мы вам напишем.",
    refundBody: (x) => `Здравствуйте, {{nombre}}!\n\nМы вернули деньги за заказ VENGA!PASS ${x.id} (${x.amount}). Эти купоны аннулированы и больше не действуют:\n\n${x.codes}\n\n${x.how}\n\nЕсли у вас есть вопросы, просто ответьте на это письмо.`,
  },
};

const orderLang = (order: Order): Lang => (isLang(order.lang) ? order.lang : "es");
const vouchersUrl = (lang: Lang) => `${SITE.url}${lp(lang, "/mi-cuenta/bonos")}`;

/** Voucher email after payment, with the same instructions as the old PDF voucher + PDF links. */
export async function sendVoucherEmail(order: Order, list: Voucher[], previewOnly: boolean) {
  if (!list.length) return;
  const lang = orderLang(order);
  const t = MAIL[lang];
  const blocks = list
    .map((v) => {
      const o = getOfferById(v.offerId, lang);
      return `${o?.title ?? ""}\n${t.orderId}: ${v.orderId} · ${t.date}: ${d(v.purchasedAt, lang)}\n${t.code}: ${v.code}\n${t.validUntil} ${d(v.expiresAt, lang)}\n${t.voucherPdf}: ${SITE.url}${voucherPdfPath(v.code, lang, true)}`;
    })
    .join("\n\n");
  await notify(
    order.email,
    "oferta",
    {
      lang,
      subject: t.voucherSubject(order.id),
      heading: t.voucherHeading,
      body: `${t.howTo}\n\n${blocks}\n\n${t.atBusiness}\n\n${t.invoice}: ${SITE.url}${invoicePdfPath(order.id, lang, true)}`,
      ctaLabel: t.myVouchers,
      ctaUrl: vouchersUrl(lang),
    },
    order.giftName || order.customerName,
    { previewOnly },
  );
}

/** Email of the business owner: the signed partner application, else the owner account (profiles in database mode). */
export async function vendorOwnerEmail(slug: string): Promise<string | undefined> {
  const app = (await listRecords("application")).find((a) => a.vendorSlug === slug && a.status === "firmada");
  return app?.email ?? (await vendorOwner(slug))?.email;
}

/** "New sale" email to each business in the order (buyer's first name only). */
export async function sendSaleNotifications(order: Order, list: Voucher[], previewOnly: boolean) {
  const byVendor = new Map<string, Voucher[]>();
  for (const v of list) {
    const o = getOfferById(v.offerId);
    if (!o) continue;
    byVendor.set(o.vendor, [...(byVendor.get(o.vendor) ?? []), v]);
  }
  const buyer = firstName(order.customerName) || "Un cliente";
  for (const [slug, vs] of byVendor) {
    const to = await vendorOwnerEmail(slug);
    if (!to) continue;
    const counts = new Map<number, number>();
    for (const v of vs) counts.set(v.offerId, (counts.get(v.offerId) ?? 0) + 1);
    const lines = [...counts].map(([id, n]) => `• ${n} × ${getOfferById(id)?.title ?? id}`).join("\n");
    const n = vs.length;
    await notify(
      to,
      "negocios",
      {
        lang: "es",
        subject: `Nueva venta en VENGA!PASS · ${n} ${n === 1 ? "bono" : "bonos"} · pedido ${order.id}`,
        heading: "¡Has vendido en VENGA!PASS! 🎉",
        body: `${buyer} acaba de comprar ${n === 1 ? "un bono" : `${n} bonos`} de ${getVendor(slug)?.name ?? "tu negocio"}:\n\n${lines}\n\nPedido: ${order.id}. El cliente te contactará para reservar dando el número de pedido y la fecha de compra; el código de canje te lo enseñará el día del servicio.\n\nTienes todas tus ventas en el panel: ${SITE.url}/panel/ventas`,
        ctaLabel: "Ver mis ventas",
        ctaUrl: `${SITE.url}/panel/ventas`,
      },
      undefined,
      { previewOnly },
    );
  }
}

/** Reminder 14 days before a voucher expires. */
export async function sendExpiryReminder(order: Order, v: Voucher, previewOnly: boolean) {
  const lang = orderLang(order);
  const t = MAIL[lang];
  const o = getOfferById(v.offerId, lang);
  const vendor = o ? getVendor(o.vendor, lang) : undefined;
  const date = d(v.expiresAt, lang);
  return notify(
    order.email,
    "sencillo",
    {
      lang,
      subject: t.expirySubject(date),
      heading: t.expiryHeading,
      body: t.expiryBody({ title: o?.title ?? "", vendor: vendor?.name ?? t.theBusiness, date, orderId: v.orderId, phone: vendor?.phone, code: v.code, pdf: `${SITE.url}${voucherPdfPath(v.code, lang, true)}` }),
      ctaLabel: t.myVouchers,
      ctaUrl: vouchersUrl(lang),
    },
    order.giftName || order.customerName,
    { previewOnly },
  );
}

/** Refund confirmation to the buyer (Admin › Pedidos › Reembolsar). */
export async function sendRefundEmail(order: Order, list: Voucher[], previewOnly: boolean) {
  const lang = orderLang(order);
  const t = MAIL[lang];
  const codes = list.map((v) => `• ${getOfferById(v.offerId, lang)?.title ?? ""} · ${v.code}`).join("\n");
  return notify(
    order.email,
    "sencillo",
    {
      lang,
      subject: t.refundSubject(order.id),
      heading: t.refundHeading,
      body: t.refundBody({ id: order.id, amount: money(order.total, lang), codes, how: order.stripeSessionId ? t.refundCard : t.refundManual }),
    },
    order.customerName,
    { previewOnly },
  );
}

/** Review request the day after redemption (daily cron), with a signed single-use link to the review form. */
export async function sendReviewRequest(order: Order, v: Voucher, previewOnly: boolean) {
  const lang = orderLang(order);
  const o = getOfferById(v.offerId, lang);
  const vendor = o ? getVendor(o.vendor, lang) : undefined;
  const url = `${SITE.url}${lp(lang, "/feedback")}?${reviewQuery(v.code)}`;
  const q = `e=${encodeURIComponent(order.email)}&t=${unsubToken(order.email)}`;
  const unsubUrl = `${SITE.url}/baja?${q}`;
  const mail = renderReviewEmail({
    lang,
    url,
    siteUrl: SITE.url,
    name: order.customerName,
    offerTitle: o?.shortTitle ?? o?.title ?? "",
    vendorName: vendor?.name ?? MAIL[lang].theBusiness,
    image: o?.images[0]?.startsWith("http") ? o.images[0] : o?.images[0] ? `${SITE.url}${o.images[0]}` : undefined,
    unsubUrl,
  });
  return deliver(order.email, mail, { kind: "resena", lang, links: [url], unsubUrl, oneClickUrl: `${SITE.url}/api/unsubscribe?${q}`, previewOnly, logPreview: true });
}
