"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/actions/partners";

/** Store the original signed contract PDF (e.g. from the old website) with the application. */
export function UploadContract({ save, stored }: { save: (p: FormState, fd: FormData) => Promise<FormState>; stored: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(save, { status: "idle" });
  return (
    <form action={action} className="mb-3 flex flex-wrap items-center gap-2 rounded-2xl bg-white p-4 text-sm ring-1 ring-black/5" data-testid="upload-contract">
      <span className="font-semibold">{stored ? "PDF original firmado guardado ✓" : "PDF original firmado:"}</span>
      <input type="file" name="file" accept="application/pdf" required aria-label="PDF original del contrato" className="text-xs" />
      <button disabled={pending} className="btn-ghost btn-sm">{pending ? "Guardando…" : stored ? "Sustituir" : "Guardar PDF"}</button>
      {state.status !== "idle" && <p role={state.status === "ok" ? "status" : "alert"} className={`w-full text-xs font-semibold ${state.status === "ok" ? "text-emerald-700" : "text-red-600"}`}>{state.message}</p>}
    </form>
  );
}
