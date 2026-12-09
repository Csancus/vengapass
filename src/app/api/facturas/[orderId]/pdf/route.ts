import type { NextRequest } from "next/server";
import { isLang } from "@/lib/i18n/config";
import { getUser } from "@/lib/auth";
import { canSeeOrder, checkDocToken } from "@/lib/commerce/access";
import { invoicePdf, pdfLang } from "@/lib/commerce/pdf";
import { round2 } from "@/lib/commerce/pricing";
import { getOrder, nextInvoiceNumber, save } from "@/lib/commerce/store";
import { getOfferById, getVendor } from "@/lib/queries";

export const dynamic = "force-dynamic";

/** Simplified invoice (factura simplificada) of a paid order: buyer (account or signed link) and admin. */
export async function GET(req: NextRequest, ctx: RouteContext<"/api/facturas/[orderId]/pdf">) {
  const id = decodeURIComponent((await ctx.params).orderId).toUpperCase();
  const q = req.nextUrl.searchParams.get("lang");
  const lang = pdfLang(isLang(q) ? q : "es"); // offer texts in the PDF's language (no Cyrillic in PDF fonts)
  let order = await getOrder(id);
  if (!order) return new Response("Not found", { status: 404 });
  if (!checkDocToken("factura", id, req.nextUrl.searchParams.get("t")) && !canSeeOrder(order, await getUser())) return new Response("Forbidden", { status: 403 });
  if (order.status !== "pagado" && order.status !== "reembolsado") return new Response("No invoice for unpaid orders", { status: 409 });
  // Demo orders (and any paid order without one) get the next number the first time it is issued.
  if (!order.invoiceNumber) order = await save("order", { ...order, invoiceNumber: await nextInvoiceNumber(new Date(order.paidAt ?? order.createdAt)) });
  const lines = order.items.map((i) => {
    const o = getOfferById(i.offerId, lang);
    const vendor = o ? getVendor(o.vendor, lang)?.name : undefined;
    return { description: `${o?.title ?? `#${i.offerId}`}${vendor ? ` · ${vendor}` : ""}`, qty: i.qty, unit: i.price, total: round2(i.price * i.qty) };
  });
  const subtotal = order.subtotal ?? round2(lines.reduce((s, l) => s + l.total, 0));
  const pdf = await invoicePdf(
    {
      number: order.invoiceNumber!,
      date: order.paidAt ?? order.createdAt,
      orderId: order.id,
      customerName: order.customerName,
      customerEmail: order.email,
      customerNif: order.nif,
      lines,
      subtotal,
      discount: order.discount ?? 0,
      coupon: order.coupon,
      total: order.total,
      refunded: order.status === "reembolsado",
    },
    lang,
  );
  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="factura-${order.invoiceNumber}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
