"use server";

import { headers } from "next/headers";
import { notify } from "@/lib/email/notify";
import { SITE } from "@/lib/queries";

type V = { code: string; orderId: string; title: string; holder: string; email: string; purchasedAt: string; expiresAt: string };
const recent = new Map<string, number[]>();

/**
 * Voucher email after purchase, with the same instructions as the old PDF voucher.
 * Preview only: the checkout is simulated, so the email goes to the preview outbox (Admin › Emails)
 * and is never sent for real. In production the Stripe webhook sends it once the payment is confirmed.
 */
export async function emailVouchers(lang: "es" | "en", list: V[]) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (hits.length >= 5 || !list.length || list.length > 20) return;
  recent.set(ip, [...hits, now]);
  const en = lang === "en";
  const v0 = list[0];
  const d = (iso: string) => new Date(iso).toLocaleDateString(en ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" });
  const blocks = list
    .map((v) => `${v.title}\n${en ? "ORDER ID" : "ID DE COMPRA"}: ${v.orderId} · ${en ? "DATE" : "FECHA"}: ${d(v.purchasedAt)}\n${en ? "REDEMPTION CODE" : "CÓDIGO DE CANJE"}: ${v.code}\n${en ? "Valid until" : "Válido hasta"} ${d(v.expiresAt)}`)
    .join("\n\n");
  await notify(
    String(v0.email).slice(0, 200),
    "oferta",
    {
      lang,
      subject: en ? `Your VENGA!PASS voucher · order ${v0.orderId}` : `Tu código VENGA!PASS · pedido ${v0.orderId}`,
      heading: en ? "Your VENGA!PASS code" : "Tu código VENGA!PASS",
      body: (en
        ? "HOW TO USE IT\nTo book with the business, give them only the order ID and the purchase date."
        : "INSTRUCCIONES DE USO\nPara reservar con el establecimiento, indica solo la ID y la fecha de compra.") +
        `\n\n${blocks}\n\n` +
        (en
          ? "When you arrive, show this email or the voucher in your account (printed or on your phone). Give the redemption code only to the business when you use your Vengapass."
          : "Cuando llegues al establecimiento presenta este email o el bono de tu cuenta, impreso o en el teléfono. Entrega el código de canje únicamente al establecimiento en el momento de usar tu Vengapass."),
      ctaLabel: en ? "See my vouchers" : "Ver mis bonos",
      ctaUrl: `${SITE.url}${en ? "/en/account/vouchers" : "/mi-cuenta/bonos"}`,
    },
    v0.holder,
    { previewOnly: true },
  );
}
