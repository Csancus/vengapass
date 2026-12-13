"use client";

import { useActionState } from "react";
import { importWpPartner, type ImportState } from "@/app/actions/migrate";

/** Import a partner who signed on the old WordPress: contract record + login account. */
export function ImportWpPartner() {
  const [state, action, pending] = useActionState<ImportState, FormData>(importWpPartner, { status: "idle" });
  return (
    <details className="rounded-3xl bg-white p-5 ring-1 ring-black/5" data-testid="import-wp">
      <summary className="cursor-pointer font-display font-bold">Importar un socio de la web anterior (WordPress)</summary>
      <form action={action} className="mt-3 space-y-3">
        <p className="text-xs text-black/55">Pega el registro (JSON) del socio con su contrato firmado. Se guarda como solicitud firmada y se crea su cuenta de acceso (sin contraseña: entra con el enlace por email y la elige en Panel › Contraseña).</p>
        <textarea name="json" id="wp-json" rows={4} className="input font-mono text-xs" required />
        {state.status !== "idle" && <p role={state.status === "ok" ? "status" : "alert"} className={`rounded-xl px-3 py-2 text-sm font-semibold ${state.status === "ok" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{state.message}</p>}
        <button disabled={pending} className="btn-primary btn-sm">{pending ? "Importando…" : "Importar"}</button>
      </form>
    </details>
  );
}
