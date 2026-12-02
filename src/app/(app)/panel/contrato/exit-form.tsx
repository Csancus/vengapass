"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { requestExit } from "@/app/actions/lifecycle";
import type { FormState } from "@/app/actions/partners";

/** Partner exit request (contract clause 9): asks for a reason and an explicit confirmation. */
export function ExitForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<FormState, FormData>(requestExit, { status: "idle" });
  useEffect(() => {
    if (state.status === "ok") router.refresh();
  }, [state, router]);
  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className="rounded-xl px-4 py-2 text-sm font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-50">
        Solicitar la baja
      </button>
    );
  return (
    <form action={action} className="grid gap-3 sm:max-w-lg">
      <label className="label" htmlFor="exit-reason">Motivo (opcional)</label>
      <textarea id="exit-reason" name="reason" rows={3} maxLength={1000} className="input" placeholder="Cuéntanos por qué te vas. Nos ayuda a mejorar." />
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="confirm" className="mt-1" required />
        <span>Entiendo que mis ofertas dejarán de venderse, que debo seguir aceptando los bonos ya vendidos hasta su caducidad y que los pagos pendientes se liquidarán como máximo el día 15 del mes siguiente.</span>
      </label>
      {state.status === "error" && <p role="alert" className="text-sm font-semibold text-red-600">{state.message}</p>}
      <div className="flex gap-2">
        <button disabled={pending} className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">{pending ? "Enviando…" : "Confirmar la baja"}</button>
        <button type="button" onClick={() => setOpen(false)} className="btn-ghost btn-sm">Cancelar</button>
      </div>
    </form>
  );
}
