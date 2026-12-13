import { PageHead, Panel } from "@/components/dash";
import { SITE } from "@/lib/queries";
import { DemoButton } from "../actions";
import { adminOnly } from "../guard";
import { wpPhotosLeft } from "@/app/actions/media";
import { CopyPhotos } from "./copy-photos";

export const metadata = { title: "Ajustes" };

const INTEGRATIONS = [
  { name: "Stripe (pagos + Connect)", state: "Por conectar", hint: "Checkout, Apple/Google Pay, pagos a negocios" },
  { name: "Supabase (base de datos + auth)", state: "Por conectar", hint: "Esquema listo en supabase/schema.sql" },
  { name: "Email (Resend)", state: "Por conectar", hint: "Bono con QR, avisos y envíos desde Admin › Emails (RESEND_API_KEY, EMAIL_FROM)" },
  { name: "Google Analytics 4 + Ads", state: "Por conectar", hint: "Conversiones de compra y alta de negocio" },
  { name: "Meta Pixel / CAPI", state: "Por conectar", hint: "Campañas para turistas en ES/EN/DE/FR/IT/RU" },
  { name: "Consentimiento de cookies (Consent Mode v2)", state: "Por conectar", hint: "Sustituye a Complianz" },
];

export const dynamic = "force-dynamic";

export default async function Settings() {
  await adminOnly("/admin/ajustes");
  const photosLeft = await wpPhotosLeft();
  return (
    <>
      <PageHead title="Ajustes de la plataforma" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Comercial">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label">Comisión por defecto (%)</label><input className="input" defaultValue={12} type="number" placeholder="12" /></div>
            <div><label className="label">Promo 0 % hasta</label><input className="input" type="date" defaultValue={SITE.launchPromoUntil} /></div>
            <div><label className="label">Validez por defecto (días)</label><input className="input" defaultValue={90} type="number" placeholder="90" /></div>
            <div><label className="label">Crédito por reembolso (meses)</label><input className="input" defaultValue={12} type="number" placeholder="12" /></div>
            <div><label className="label">Día de liquidación</label><input className="input" defaultValue={10} type="number" placeholder="10" /></div>
            <div><label className="label">IGIC</label><input className="input" defaultValue="7 % (incluido en precio)" placeholder="7 %" /></div>
          </div>
          <div className="mt-4"><DemoButton label="Guardar ajustes" /></div>
        </Panel>
        <Panel title="Fotos del WordPress antiguo">
          <CopyPhotos left={photosLeft} />
        </Panel>
        <Panel title="Idiomas">
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between rounded-xl bg-mist px-4 py-2.5"><span>Español (principal)</span><b className="text-emerald-700">Activo</b></li>
            <li className="flex justify-between rounded-xl bg-mist px-4 py-2.5"><span>English · /en</span><b className="text-amber-700">Fase 2</b></li>
            <li className="flex justify-between rounded-xl bg-mist px-4 py-2.5"><span>Deutsch · /de</span><b className="text-amber-700">Fase 2</b></li>
          </ul>
          <p className="mt-3 text-xs text-black/45">Con URLs traducidas y hreflang, no con traductor automático como GTranslate.</p>
        </Panel>
        <Panel title="Integraciones" className="lg:col-span-2">
          <ul className="grid gap-3 sm:grid-cols-2">
            {INTEGRATIONS.map((i) => (
              <li key={i.name} className="rounded-2xl ring-1 ring-black/5 p-4">
                <div className="flex justify-between gap-2"><b className="text-sm">{i.name}</b><span className="chip bg-amber-100 text-amber-800">{i.state}</span></div>
                <p className="mt-1 text-xs text-black/50">{i.hint}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
