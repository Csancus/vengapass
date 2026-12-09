"use client";

import { useActionState, useState } from "react";
import type { FormState } from "@/app/actions/partners";

/** Per-partner commission (contract clause 5). Editable until the contract is signed; the signed text keeps it. */
export function CommissionForm({ save, value, locked, isDefault }: { save: (p: FormState, fd: FormData) => Promise<FormState>; value: number; locked: boolean; isDefault: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(save, { status: "idle" });
  const [v, setV] = useState(String(value));
  if (locked)
    return (
      <p className="text-sm">
        Comisión pactada: <b>{value} %</b> <span className="text-black/50">(fijada en el contrato firmado)</span>
      </p>
    );
  return (
    <form action={action} className="grid gap-2">
      <label className="label" htmlFor="commission">Comisión para este negocio (%)</label>
      <div className="flex items-center gap-2">
        <input id="commission" name="commission" type="number" min={0} max={100} step={0.5} value={v} onChange={(e) => setV(e.target.value)} placeholder="30" className="input w-28" required />
        <button disabled={pending} className="btn-primary btn-sm">{pending ? "Guardando…" : "Guardar"}</button>
      </div>
      <p className="text-xs text-black/50">
        {isDefault && state.status === "idle" ? "Ahora se usa la comisión estándar. " : ""}Este porcentaje aparece en el contrato que firma el negocio. Ponlo antes de aprobar o antes de que firme.
      </p>
      {state.status !== "idle" && <p role="status" className={`text-sm font-semibold ${state.status === "ok" ? "text-emerald-700" : "text-red-600"}`}>{state.message}</p>}
    </form>
  );
}
