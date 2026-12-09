import "server-only";
import { notify } from "@/lib/email/notify";
import { firstName } from "@/lib/email/templates";
import { list as listRecords } from "@/lib/partners/store";
import { vendorOwner } from "@/lib/partners/lifecycle";
import { SITE, getOfferById, getVendor } from "@/lib/queries";
import type { Order, Voucher } from "@/lib/types";
import { invoicePdfPath, voucherPdfPath } from "./access";

const d = (iso: string, en: boolean) => new Date(iso).toLocaleDateString(en ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "Atlantic/Canary" });

/** Voucher email after payment, with the same instructions as the old PDF voucher + PDF links. */
export async function sendVoucherEmail(order: Order, list: Voucher[], previewOnly: boolean) {
  if (!list.length) return;
  const lang = order.lang ?? "es";
  const en = lang === "en";
  const blocks = list
    .map((v) => {
      const o = getOfferById(v.offerId, lang);
      return `${o?.title ?? ""}\n${en ? "ORDER ID" : "ID DE COMPRA"}: ${v.orderId} · ${en ? "DATE" : "FECHA"}: ${d(v.purchasedAt, en)}\n${en ? "REDEMPTION CODE" : "CÓDIGO DE CANJE"}: ${v.code}\n${en ? "Valid until" : "Válido hasta"} ${d(v.expiresAt, en)}\n${en ? "Voucher PDF" : "Bono en PDF"}: ${SITE.url}${voucherPdfPath(v.code, lang, true)}`;
    })
    .join("\n\n");
  await notify(
    order.email,
    "oferta",
    {
      lang,
      subject: en ? `Your VENGA!PASS voucher · order ${order.id}` : `Tu código VENGA!PASS · pedido ${order.id}`,
      heading: en ? "Your VENGA!PASS code" : "Tu código VENGA!PASS",
      body:
        (en
          ? "HOW TO USE IT\nTo book with the business, give them only the order ID and the purchase date."
          : "INSTRUCCIONES DE USO\nPara reservar con el establecimiento, indica solo la ID y la fecha de compra.") +
        `\n\n${blocks}\n\n` +
        (en
          ? "When you arrive, show this email or the voucher in your account (printed or on your phone). Give the redemption code only to the business when you use your Vengapass."
          : "Cuando llegues al establecimiento presenta este email o el bono de tu cuenta, impreso o en el teléfono. Entrega el código de canje únicamente al establecimiento en el momento de usar tu Vengapass.") +
        `\n\n${en ? "Invoice" : "Factura"}: ${SITE.url}${invoicePdfPath(order.id, lang, true)}`,
      ctaLabel: en ? "See my vouchers" : "Ver mis bonos",
      ctaUrl: `${SITE.url}${en ? "/en/account/vouchers" : "/mi-cuenta/bonos"}`,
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
  const lang = order.lang ?? "es";
  const en = lang === "en";
  const o = getOfferById(v.offerId, lang);
  const vendor = o ? getVendor(o.vendor, lang) : undefined;
  return notify(
    order.email,
    "sencillo",
    {
      lang,
      subject: en ? `Your voucher expires on ${d(v.expiresAt, en)}` : `Tu bono caduca el ${d(v.expiresAt, en)}`,
      heading: en ? "Your VENGA!PASS voucher expires soon" : "Tu bono VENGA!PASS caduca pronto",
      body: en
        ? `Hi {{nombre}},\n\nyour voucher for “${o?.title ?? ""}” at ${vendor?.name ?? "the business"} is valid until ${d(v.expiresAt, en)}. Book now with the business giving them your order ID ${v.orderId} and the purchase date${vendor?.phone ? ` (phone ${vendor.phone})` : ""}.\n\nRedemption code: ${v.code}\nVoucher PDF: ${SITE.url}${voucherPdfPath(v.code, lang, true)}\n\nExpired vouchers cannot be used or refunded.`
        : `Hola {{nombre}}:\n\ntu bono de «${o?.title ?? ""}» en ${vendor?.name ?? "el establecimiento"} es válido hasta el ${d(v.expiresAt, en)}. Reserva ya con el establecimiento indicando tu ID de compra ${v.orderId} y la fecha de compra${vendor?.phone ? ` (teléfono ${vendor.phone})` : ""}.\n\nCódigo de canje: ${v.code}\nBono en PDF: ${SITE.url}${voucherPdfPath(v.code, lang, true)}\n\nLos bonos caducados no se pueden usar ni reembolsar.`,
      ctaLabel: en ? "See my vouchers" : "Ver mis bonos",
      ctaUrl: `${SITE.url}${en ? "/en/account/vouchers" : "/mi-cuenta/bonos"}`,
    },
    order.giftName || order.customerName,
    { previewOnly },
  );
}

/** Refund confirmation to the buyer (Admin › Pedidos › Reembolsar). */
export async function sendRefundEmail(order: Order, list: Voucher[], previewOnly: boolean) {
  const lang = order.lang ?? "es";
  const en = lang === "en";
  const codes = list.map((v) => `• ${getOfferById(v.offerId, lang)?.title ?? ""} · ${v.code}`).join("\n");
  const amount = order.total.toLocaleString(en ? "en-GB" : "es-ES", { style: "currency", currency: "EUR" });
  const how = order.stripeSessionId
    ? en ? "The money goes back to the card you paid with; depending on your bank it can take 5–10 days to show." : "El dinero vuelve a la tarjeta con la que pagaste; según tu banco puede tardar de 5 a 10 días en verse."
    : en ? "We will contact you if we need any detail to send you the money." : "Si necesitamos algún dato para devolverte el dinero, te escribiremos.";
  return notify(
    order.email,
    "sencillo",
    {
      lang,
      subject: en ? `Refund of your order ${order.id}` : `Reembolso de tu pedido ${order.id}`,
      heading: en ? "We have refunded your order" : "Hemos reembolsado tu pedido",
      body: en
        ? `Hi {{nombre}},\n\nwe have refunded your VENGA!PASS order ${order.id} (${amount}). These vouchers are cancelled and can no longer be used:\n\n${codes}\n\n${how}\n\nIf you have any questions, just reply to this email.`
        : `Hola {{nombre}}:\n\nhemos reembolsado tu pedido VENGA!PASS ${order.id} (${amount}). Estos bonos quedan anulados y ya no se pueden usar:\n\n${codes}\n\n${how}\n\nSi tienes cualquier duda, responde a este email.`,
    },
    order.customerName,
    { previewOnly },
  );
}
