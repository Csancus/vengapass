import "server-only";
import { voucherPdfPath } from "@/lib/commerce/access";
import { allOrders, allVouchers } from "@/lib/commerce/store";
import type { Lang } from "@/lib/i18n/config";
import { getOfferById, getVendor } from "@/lib/queries";
import type { User } from "@/lib/types";
import type { VoucherView } from "@/components/voucher-card";

// The customer's orders: bought while logged in, or as a guest with the same email.
const mine = (u: User) => (o: { customerId: string; email: string }) => o.customerId === u.id || (!!u.email && o.email.toLowerCase() === u.email.toLowerCase());

export async function customerOrders(user: User) {
  return (await allOrders()).filter((o) => o.status !== "pendiente" && mine(user)(o));
}

async function myVouchers(user: User) {
  const orderIds = new Set((await customerOrders(user)).map((o) => o.id));
  return (await allVouchers()).filter((v) => v.customerId === user.id || orderIds.has(v.orderId));
}

export async function customerVouchers(user: User, lang: Lang = "es"): Promise<VoucherView[]> {
  return (await myVouchers(user)).flatMap((v) => {
    const o = getOfferById(v.offerId, lang);
    if (!o) return [];
    return [
      {
        code: v.code,
        title: o.shortTitle,
        vendor: getVendor(o.vendor, lang)?.name ?? "",
        image: o.images[0],
        holder: v.holder,
        expiresAt: v.expiresAt,
        orderId: v.orderId,
        status: v.status,
        gift: v.gift,
        price: v.paid ?? o.price,
        pdfUrl: v.status === "reembolsado" ? undefined : voucherPdfPath(v.code, lang),
      },
    ];
  });
}

export async function customerSavings(user: User) {
  return (await myVouchers(user))
    .filter((v) => v.status !== "reembolsado")
    .reduce((s, v) => {
      const o = getOfferById(v.offerId);
      return s + (o ? o.originalPrice - (v.paid ?? o.price) : 0);
    }, 0);
}
