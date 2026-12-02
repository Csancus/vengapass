import "server-only";
import { orders, vouchers } from "@/lib/data/ops";
import type { Lang } from "@/lib/i18n/config";
import { getOfferById, getVendor } from "@/lib/queries";
import type { VoucherView } from "@/components/voucher-card";

export function customerVouchers(userId: string, lang: Lang = "es"): VoucherView[] {
  return vouchers
    .filter((v) => v.customerId === userId)
    .map((v) => {
      const o = getOfferById(v.offerId, lang)!;
      return {
        code: v.code,
        title: o.shortTitle,
        vendor: getVendor(o.vendor, lang)?.name ?? "",
        image: o.images[0],
        holder: v.holder,
        expiresAt: v.expiresAt,
        orderId: v.orderId,
        status: v.status,
        gift: v.gift,
        price: o.price,
      };
    });
}

export const customerOrders = (userId: string) => orders.filter((o) => o.customerId === userId);

export const customerSavings = (userId: string) =>
  vouchers
    .filter((v) => v.customerId === userId && v.status !== "reembolsado")
    .reduce((s, v) => {
      const o = getOfferById(v.offerId);
      return s + (o ? o.originalPrice - o.price : 0);
    }, 0);
