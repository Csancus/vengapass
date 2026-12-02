import Link from "next/link";
import { getUser } from "@/lib/auth";
import { eur } from "@/lib/queries";
import { customerOrders, customerSavings, customerVouchers } from "./data";
import { VoucherList } from "./vouchers";

export default async function AccountHome() {
  const user = (await getUser())!;
  const vs = customerVouchers(user.id);
  const saved = customerSavings(user.id);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Bonos activos</h2>
          <Link href="/mi-cuenta/bonos" className="text-sm font-semibold text-brand-600">Ver todos</Link>
        </div>
        <VoucherList seed={vs.filter((v) => v.status === "activo")} limit={3} />
      </div>
      <aside className="space-y-4">
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-magenta-500 p-6 text-white">
          <p className="text-sm text-white/80">Has ahorrado</p>
          <p className="font-display text-4xl font-extrabold">{eur(saved)}</p>
          <p className="mt-1 text-xs text-white/70">con {vs.length} bonos Vengapass</p>
        </div>
        <div className="card p-6">
          <p className="font-bold">Pedidos</p>
          <p className="text-sm text-black/55">{customerOrders(user.id).length} pedidos realizados</p>
          <Link href="/mi-cuenta/pedidos" className="btn-ghost btn-sm mt-3">Ver pedidos</Link>
        </div>
        <div className="card p-6">
          <p className="font-bold">¿Un regalo?</p>
          <p className="text-sm text-black/55">Regala experiencias en Tenerife con bono sin precio.</p>
          <Link href="/regalos-tenerife" className="btn-ghost btn-sm mt-3">Ideas de regalo</Link>
        </div>
      </aside>
    </div>
  );
}
