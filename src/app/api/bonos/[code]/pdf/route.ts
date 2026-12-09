import type { NextRequest } from "next/server";
import { isLang } from "@/lib/i18n/config";
import { getUser } from "@/lib/auth";
import { canSeeOrder, checkDocToken } from "@/lib/commerce/access";
import { pdfLang, voucherPdf } from "@/lib/commerce/pdf";
import { getOrder, getVoucher } from "@/lib/commerce/store";
import { getOfferById, getVendor } from "@/lib/queries";

export const dynamic = "force-dynamic";

/** Voucher PDF: for the buyer (account or signed email link) and admin staff only. */
export async function GET(req: NextRequest, ctx: RouteContext<"/api/bonos/[code]/pdf">) {
  const code = decodeURIComponent((await ctx.params).code).toUpperCase();
  const q = req.nextUrl.searchParams.get("lang");
  const lang = pdfLang(isLang(q) ? q : "es"); // offer texts in the PDF's language (no Cyrillic in PDF fonts)
  const v = await getVoucher(code);
  if (!v) return new Response("Not found", { status: 404 });
  const order = await getOrder(v.orderId);
  const allowed = checkDocToken("bono", code, req.nextUrl.searchParams.get("t")) || (order ? canSeeOrder(order, await getUser()) : (await getUser())?.role === "admin");
  if (!allowed) return new Response("Forbidden", { status: 403 });
  const offer = getOfferById(v.offerId, lang);
  const vendor = offer ? getVendor(offer.vendor, lang) : undefined;
  const pdf = await voucherPdf(
    {
      code: v.code,
      orderId: v.orderId,
      purchasedAt: v.purchasedAt,
      expiresAt: v.expiresAt,
      holder: v.holder,
      status: v.status,
      gift: v.gift,
      giftMessage: order?.giftMessage,
      offerTitle: offer?.title ?? "",
      vendorName: vendor?.name ?? "",
      address: vendor?.address ?? "",
      phone: vendor?.phone ?? "",
      conditions: offer?.conditions ?? [],
    },
    lang,
  );
  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="vengapass-${v.code}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
