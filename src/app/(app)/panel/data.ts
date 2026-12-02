import "server-only";
import { offers } from "@/lib/data/catalog";
import { users } from "@/lib/data/ops";
import { requireRole } from "@/lib/auth";
import { allOrders, allVouchers } from "@/lib/commerce/store";
import { getVendor } from "@/lib/queries";
import { payoutsFor } from "@/lib/partners/lifecycle";

export async function vendorContext(path: string, ownerOnly = true) {
  const user = await requireRole(ownerOnly ? ["colaborador"] : ["colaborador", "empleado"], path);
  const vendor = getVendor(user.vendor!)!;
  const myOffers = offers.filter((o) => o.vendor === vendor.slug);
  const ids = new Set(myOffers.map((o) => o.id));
  const [vouchers, orders] = await Promise.all([allVouchers(), allOrders()]);
  const myVouchers = vouchers.filter((v) => ids.has(v.offerId));
  const myOrders = orders.filter((o) => o.status !== "pendiente" && o.status !== "fallido" && o.items.some((i) => ids.has(i.offerId)));
  const myPayoutsWithState = await payoutsFor(vendor.slug); // live payouts (incl. no-show) + admin hold / paid state
  const team = users.filter((u) => u.vendor === vendor.slug);
  return { user, vendor, myOffers, myVouchers, myOrders, myPayouts: myPayoutsWithState, team };
}
