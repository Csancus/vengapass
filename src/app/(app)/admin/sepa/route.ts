import { getUser } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { sepaPlan, sepaXml } from "@/lib/commerce/sepa";

export const dynamic = "force-dynamic";

/** Next banking day (Mon–Fri) after today, as YYYY-MM-DD. */
function nextBankingDay() {
  const d = new Date();
  do d.setUTCDate(d.getUTCDate() + 1);
  while (d.getUTCDay() === 0 || d.getUTCDay() === 6);
  return d.toISOString().slice(0, 10);
}

/** /admin/sepa: SEPA credit transfer file (pain.001.001.03) of the payouts due. Admin only. */
export async function GET() {
  const u = await getUser();
  if (!u || u.role !== "admin") return new Response("Forbidden", { status: 403 });
  const plan = await sepaPlan();
  if (!plan.debtorIban) return new Response("Falta SEPA_DEBTOR_IBAN (cuenta de cargo) en la configuración.", { status: 409, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  if (!plan.ready.length) return new Response("No hay liquidaciones pendientes con IBAN de meses cerrados.", { status: 409, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const { xml, msgId, total } = sepaXml({ ...plan, debtorIban: plan.debtorIban }, nextBankingDay());
  await logActivity(u, "pago.sepa", `Fichero SEPA ${msgId}: ${plan.ready.length} transferencias`, `${total.toFixed(2)} €`);
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Content-Disposition": `attachment; filename="vengapass-sepa-${new Date().toISOString().slice(0, 10)}.xml"`,
      "Cache-Control": "no-store",
    },
  });
}
