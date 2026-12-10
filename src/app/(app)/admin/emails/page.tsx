import { PageHead, Panel, Table } from "@/components/dash";
import { campaignHistory } from "@/app/actions/email";
import { CATEGORY_LABEL, getAudience, ZONE_LABEL } from "@/lib/email/audience";
import { EMAIL_FROM, emailEnabled } from "@/lib/email/send";
import { outbox } from "@/lib/email/notify";
import { recentEmails } from "@/lib/email/log";
import { TEMPLATES } from "@/lib/email/templates";
import { SITE, getVendor, live } from "@/lib/queries";
import { adminOnly } from "../guard";
import { Composer } from "./composer";
import { LoginPreview } from "./login-preview";
import { ReviewPreview } from "./review-preview";

export const metadata = { title: "Emails" };
export const dynamic = "force-dynamic";

export default async function Emails() {
  await adminOnly("/admin/emails");
  const [contacts, history, log] = await Promise.all([getAudience(), campaignHistory(), recentEmails(60)]);
  const sample = live("es").find((o) => !o.demo) ?? live("es")[0];
  const sampleImg = sample?.images[0] ? (sample.images[0].startsWith("http") ? sample.images[0] : `${SITE.url}${sample.images[0]}`) : undefined;
  return (
    <>
      <PageHead
        title="Enviar emails"
        sub={emailEnabled ? `Remitente: ${EMAIL_FROM}` : "Vista previa: el envío se simula hasta conectar Resend (RESEND_API_KEY)."}
      />
      <Composer contacts={contacts} categories={CATEGORY_LABEL} zones={ZONE_LABEL} siteUrl={SITE.url} live={emailEnabled} />
      <Panel title="Email de acceso (enlace para entrar)" className="mt-6">
        <p className="mb-3 text-xs text-black/50">
          Se envía por Resend desde {EMAIL_FROM} con este diseño, en el idioma de la página donde se pidió. El enlace sirve una vez y caduca en 1 hora.
          Las cuentas nuevas reciben la versión de bienvenida.
        </p>
        <LoginPreview siteUrl={SITE.url} />
      </Panel>
      <Panel title="Email de opinión (después de canjear un bono)" className="mt-6">
        <p className="mb-3 text-xs text-black/50">
          El cron diario lo envía una vez por bono al comprador, al menos un día después del canje (no a los no-show ni a las direcciones dadas de baja), en el idioma del pedido.
          Cada estrella abre el formulario con esa nota marcada; el enlace va firmado, sirve para una sola opinión y caduca a los 60 días.
        </p>
        <ReviewPreview siteUrl={SITE.url} offerTitle={sample?.shortTitle ?? "Tour en moto al Teide"} vendorName={(sample && getVendor(sample.vendor)?.name) ?? "Teide Moto Experience"} image={sampleImg} />
      </Panel>
      {log.length > 0 && (
        <Panel title="Registro de emails automáticos" className="mt-6">
          <p className="mb-3 text-xs text-black/50">Últimos envíos (accesos, avisos y peticiones de opinión). Por seguridad no se guardan el contenido ni los enlaces.</p>
          <Table head={["Fecha", "Tipo", "Para", "Asunto", "Estado"]}>
            {log.map((m, i) => (
              <tr key={i} data-email-log={m.kind}>
                <td className="px-5 py-2.5 text-xs whitespace-nowrap">{new Date(m.created_at).toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short", timeZone: "Atlantic/Canary" })}</td>
                <td className="px-5 py-2.5 text-xs">{m.kind === "acceso" ? "Acceso" : m.kind === "resena" ? "Opinión" : "Aviso"}{m.lang ? ` · ${m.lang.toUpperCase()}` : ""}</td>
                <td className="px-5 py-2.5 text-xs">{m.to_email}</td>
                <td className="px-5 py-2.5">{m.subject}</td>
                <td className={`px-5 py-2.5 text-xs ${m.status === "fallido" ? "font-semibold text-red-700" : m.status === "simulado" ? "text-amber-700" : "text-emerald-700"}`} title={m.error ?? undefined}>{m.status}</td>
              </tr>
            ))}
          </Table>
        </Panel>
      )}
      <Panel title="Emails automáticos recientes" className="mt-6">
        <p className="mb-3 text-xs text-black/50">
          Solicitudes, aprobaciones, contratos, revisión de ofertas, opiniones y bonos.{" "}
          {emailEnabled ? "Se envían de verdad; aquí ves los últimos." : "Vista previa: no salen del servidor; abre el enlace para seguir el proceso."}
        </p>
        {outbox().length ? (
          <ul className="divide-y divide-black/5 text-sm" data-testid="outbox">
            {outbox().map((m, i) => (
              <li key={i} className="flex flex-wrap items-start justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <p className="font-medium">{m.subject}</p>
                  <p className="text-xs text-black/50">{m.from && <>De {m.from} · </>}Para {m.to} · {new Date(m.at).toLocaleString("es-ES", { timeZone: "Atlantic/Canary" })} {m.sent ? "· enviado" : "· simulado"}{m.attachments?.length ? ` · adjunto: ${m.attachments.join(", ")}` : ""}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {m.links.slice(0, 1).map((l) => (
                    <a key={l} href={l.replace(SITE.url, "")} className="text-xs font-semibold text-brand-700 hover:underline">Abrir enlace del email</a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-black/50">Todavía no hay emails automáticos.</p>
        )}
      </Panel>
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
