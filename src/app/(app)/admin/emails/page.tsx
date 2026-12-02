import { PageHead, Panel, Table } from "@/components/dash";
import { campaignHistory } from "@/app/actions/email";
import { CATEGORY_LABEL, getAudience, ZONE_LABEL } from "@/lib/email/audience";
import { EMAIL_FROM, emailEnabled } from "@/lib/email/send";
import { TEMPLATES } from "@/lib/email/templates";
import { SITE } from "@/lib/queries";
import { adminOnly } from "../guard";
import { Composer } from "./composer";

export const metadata = { title: "Emails" };
export const dynamic = "force-dynamic";

export default async function Emails() {
  await adminOnly("/admin/emails");
  const [contacts, history] = await Promise.all([getAudience(), campaignHistory()]);
  return (
    <>
      <PageHead
        title="Enviar emails"
        sub={emailEnabled ? `Remitente: ${EMAIL_FROM}` : "Vista previa: el envío se simula hasta conectar Resend (RESEND_API_KEY)."}
      />
      <Composer contacts={contacts} categories={CATEGORY_LABEL} zones={ZONE_LABEL} siteUrl={SITE.url} live={emailEnabled} />
      <Panel title="Últimos envíos" className="mt-6">
        {history.length ? (
          <Table head={["Fecha", "Asunto", "Diseño", "Tipo", "Destinatarios", "Enviados", "Por"]}>
            {history.map((h) => (
              <tr key={h.id}>
                <td className="px-5 py-3 text-xs">{new Date(h.at).toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short", timeZone: "Atlantic/Canary" })}</td>
                <td className="px-5 py-3 font-medium">{h.subject}</td>
                <td className="px-5 py-3 text-xs">{TEMPLATES.find((t) => t.id === h.template)?.name}</td>
                <td className="px-5 py-3 text-xs">{h.purpose === "comercial" ? "Comercial" : "Informativo"}</td>
                <td className="px-5 py-3">{h.recipients}</td>
                <td className="px-5 py-3">{h.sent}{h.skipped ? <span className="text-xs text-black/45"> ({h.skipped} omitidos)</span> : null}{h.simulated ? <span className="ml-1 text-xs text-amber-700">simulado</span> : null}</td>
                <td className="px-5 py-3 text-xs">{h.by}</td>
              </tr>
            ))}
          </Table>
        ) : (
          <p className="text-sm text-black/50">Todavía no se ha enviado nada.</p>
        )}
      </Panel>
    </>
  );
}
