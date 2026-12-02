import { PageHead, Panel, StatusPill, Table } from "@/components/dash";
import { vouchers } from "@/lib/data/ops";
import { fmtDate, getOfferById, getVendor } from "@/lib/queries";
import { adminOnly } from "../guard";

export const metadata = { title: "Bonos" };

export default async function AdminVouchers({ searchParams }: PageProps<"/admin/bonos">) {
  await adminOnly("/admin/bonos");
  const sp = await searchParams;
  const q = String(sp.q ?? "").toUpperCase();
  const st = String(sp.estado ?? "");
  const list = vouchers.filter((v) => (!q || `${v.code} ${v.orderId} ${v.holder.toUpperCase()}`.includes(q)) && (!st || v.status === st));
  const count = (s: string) => vouchers.filter((v) => v.status === s).length;
  return (
    <>
      <PageHead
        title="Bonos"
        sub={`Activos ${count("activo")} · Canjeados ${count("canjeado")} · Caducados ${count("caducado")} · Reembolsados ${count("reembolsado")}`}
        action={
          <form className="flex flex-wrap gap-2">
            <input name="q" defaultValue={q} placeholder="Código, pedido o titular" className="input w-56" />
            <select name="estado" defaultValue={st} className="input w-36">
              <option value="">Todos</option>
              <option value="activo">Activo</option>
              <option value="canjeado">Canjeado</option>
              <option value="caducado">Caducado</option>
              <option value="reembolsado">Reembolsado</option>
            </select>
            <button className="btn-dark">Filtrar</button>
          </form>
        }
      />
      <Panel>
        <Table head={["Código", "Pedido", "Titular", "Oferta", "Negocio", "Compra", "Caduca", "Canje", "Estado"]}>
          {list.slice(0, 100).map((v) => {
            const o = getOfferById(v.offerId)!;
            return (
              <tr key={v.code}>
                <td className="px-5 py-2.5 font-mono text-xs font-semibold">{v.code}</td>
                <td className="px-5 py-2.5 font-mono text-xs">{v.orderId}</td>
                <td className="px-5 py-2.5">{v.holder}{v.gift && " 🎁"}</td>
                <td className="px-5 py-2.5 text-xs">{o.shortTitle}</td>
                <td className="px-5 py-2.5 text-xs">{getVendor(o.vendor)?.name}</td>
                <td className="px-5 py-2.5 text-xs">{fmtDate(v.purchasedAt)}</td>
                <td className="px-5 py-2.5 text-xs">{fmtDate(v.expiresAt)}</td>
                <td className="px-5 py-2.5 text-xs">{v.redeemedAt ? fmtDate(v.redeemedAt) : "—"}</td>
                <td className="px-5 py-2.5"><StatusPill s={v.status} /></td>
              </tr>
            );
          })}
        </Table>
      </Panel>
    </>
  );
}
