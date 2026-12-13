import { Markdown } from "./md";
import { PrintButton } from "./print-button";
import type { SignedContract } from "@/lib/partners/store";
import { maskIban } from "@/lib/partners/contract-fill";

/** Signed contract with signature and audit data. Printable (browser print → PDF). */
export function ContractView({ c, showIban = false }: { c: SignedContract; showIban?: boolean }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5 print:shadow-none print:ring-0">
      <div className="mb-4 flex items-center justify-between gap-3 print:hidden">
        <h2 className="font-display text-lg font-bold">Contrato firmado</h2>
        <PrintButton />
      </div>
      <article className="prose-vp max-w-none text-sm" lang="es">
        <Markdown md={c.text} />
      </article>
      <div className="mt-6 grid gap-4 border-t border-black/10 pt-4 sm:grid-cols-[1fr_auto]">
        <dl className="grid gap-1 text-xs text-black/60">
          <div>
            Firmado por <b className="text-ink">{c.signerName}</b> (DNI/NIE {c.signerId}) en nombre de <b className="text-ink">{c.legalName}</b> ({c.taxId})
          </div>
          <div>Fecha: {new Date(c.signedAt).toLocaleString("es-ES", { timeZone: "Atlantic/Canary" })} (hora de Canarias)</div>
          <div>IBAN: {c.iban ? (showIban ? c.iban : maskIban(c.iban)) : "no indicado al firmar (se añade en Panel › Pagos)"}</div>
          <div>IP: {c.ip} · Versión {c.version}</div>
          <div className="break-all">Huella SHA-256 del texto: {c.textHash}</div>
        </dl>
        {c.signature ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.signature} alt={`Firma de ${c.signerName}`} className="h-28 w-auto rounded-xl bg-mist p-2" />
        ) : (
          <p className="max-w-xs rounded-xl bg-mist p-3 text-xs text-black/60" data-testid="contract-consent">
            Aceptado online{c.source === "wordpress" ? " en el formulario de contratación de la web anterior (WordPress)" : ""}, marcando la casilla: «{c.consent ?? "acepto el contrato"}»
          </p>
        )}
      </div>
    </section>
  );
}
