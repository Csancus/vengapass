import Link from "next/link";
import { getUser } from "@/lib/auth";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { eur } from "@/lib/format";
import { customerOrders, customerSavings, customerVouchers } from "./data";
import { VoucherList } from "./vouchers";

const T = {
  es: {
    active: "Bonos activos",
    all: "Ver todos",
    saved: "Has ahorrado",
    withN: (n: number) => `con ${n} bonos Vengapass`,
    orders: "Pedidos",
    ordersN: (n: number) => `${n} pedidos realizados`,
    seeOrders: "Ver pedidos",
    gift: "¿Un regalo?",
    giftText: "Regala experiencias en Tenerife con bono sin precio.",
    giftIdeas: "Ideas de regalo",
  },
  en: {
    active: "Active vouchers",
    all: "See all",
    saved: "You have saved",
    withN: (n: number) => `with ${n} Vengapass ${n === 1 ? "voucher" : "vouchers"}`,
    orders: "Orders",
    ordersN: (n: number) => `${n} ${n === 1 ? "order" : "orders"} placed`,
    seeOrders: "See orders",
    gift: "A gift?",
    giftText: "Give experiences in Tenerife with a voucher that shows no price.",
    giftIdeas: "Gift ideas",
  },
};

export default async function AccountHome({ params }: PageProps<"/[lang]/mi-cuenta">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const user = (await getUser())!;
  const [vs, saved, orders] = await Promise.all([customerVouchers(user, lang), customerSavings(user), customerOrders(user)]);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{t.active}</h2>
          <Link href={lp(lang, "/mi-cuenta/bonos")} className="text-sm font-semibold text-brand-600">{t.all}</Link>
        </div>
        <VoucherList seed={vs.filter((v) => v.status === "activo")} limit={3} />
      </div>
      <aside className="space-y-4">
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-magenta-500 p-6 text-white">
          <p className="text-sm text-white/80">{t.saved}</p>
          <p className="font-display text-4xl font-extrabold">{eur(saved, lang)}</p>
          <p className="mt-1 text-xs text-white/70">{t.withN(vs.length)}</p>
        </div>
        <div className="card p-6">
          <p className="font-bold">{t.orders}</p>
          <p className="text-sm text-black/55">{t.ordersN(orders.length)}</p>
          <Link href={lp(lang, "/mi-cuenta/pedidos")} className="btn-ghost btn-sm mt-3">{t.seeOrders}</Link>
        </div>
        <div className="card p-6">
          <p className="font-bold">{t.gift}</p>
          <p className="text-sm text-black/55">{t.giftText}</p>
          <Link href={lp(lang, "/regalos-tenerife")} className="btn-ghost btn-sm mt-3">{t.giftIdeas}</Link>
        </div>
      </aside>
    </div>
  );
}
