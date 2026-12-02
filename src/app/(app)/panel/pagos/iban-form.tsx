"use client";

import { useActionState, useState } from "react";
import { savePayoutIban, type FormState } from "@/app/actions/partners";

/** The old contract lets partners sign without an IBAN and add it later from their dashboard. */
export function IbanForm({ current }: { current?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(savePayoutIban, { status: "idle" });
  const [iban, setIban] = useState("");
  return (
    <form action={action} className="grid gap-3 sm:max-w-md">
      <p className="text-sm text-black/60">
        {current ? <>IBAN actual: <b>{current}</b></> : "Todavía no has añadido una cuenta. Sin IBAN no podemos hacerte la liquidación mensual."}
      </p>
      <label className="label" htmlFor="iban">{current ? "Cambiar IBAN" : "Añadir IBAN"}</label>
      <input id="iban" name="iban" className="input" value={iban} onChange={(e) => setIban(e.target.value)} placeholder="ES00 0000 0000 0000 0000 0000" autoComplete="off" required />
      {state.status !== "idle" && (
        <p role="status" className={`text-sm font-semibold ${state.status === "ok" ? "text-emerald-700" : "text-red-600"}`}>{state.message}</p>
      )}
      <button disabled={pending} className="btn-primary justify-self-start">{pending ? "Guardando…" : "Guardar IBAN"}</button>
    </form>
  );
}
