import { clsx } from "clsx";

export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="-mx-5 overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead>
          <tr className="border-b border-black/5 text-xs uppercase tracking-wider text-black/40">
            {head.map((h) => (
              <th key={h} className="px-5 py-2 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-black/5">{children}</tbody>
      </table>
    </div>
  );
}

const PILL: Record<string, string> = {
  activo: "bg-emerald-100 text-emerald-700",
  publicada: "bg-emerald-100 text-emerald-700",
  pagado: "bg-emerald-100 text-emerald-700",
  aprobada: "bg-emerald-100 text-emerald-700",
  canjeado: "bg-sky-100 text-sky-700",
  pendiente: "bg-amber-100 text-amber-800",
  nueva: "bg-brand-100 text-brand-700",
  pausada: "bg-black/5 text-black/55",
  borrador: "bg-black/5 text-black/55",
  caducado: "bg-red-100 text-red-700",
  rechazada: "bg-red-100 text-red-700",
  suspendido: "bg-red-100 text-red-700",
  reembolsado: "bg-orange-100 text-orange-700",
  fallido: "bg-red-100 text-red-700",
  inactivo: "bg-black/5 text-black/55",
  archivada: "bg-black/10 text-black/50",
  retenido: "bg-orange-100 text-orange-800",
  baja: "bg-orange-100 text-orange-800",
  cerrado: "bg-black/10 text-black/50",
};
export function StatusPill({ s }: { s: string }) {
  return <span className={clsx("chip px-2.5 py-0.5 capitalize", PILL[s] ?? "bg-black/5")}>{s}</span>;
}

