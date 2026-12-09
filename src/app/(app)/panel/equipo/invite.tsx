"use client";

import { useActionState } from "react";
import { inviteEmployee } from "@/app/actions/panel";
import type { FormState } from "@/app/actions/partners";

export function InviteForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(inviteEmployee, { status: "idle" });
  const kept = state.status === "error" ? state.values : undefined;
  return (
    <form action={action} key={state.status === "ok" ? state.message : "invite"} className="space-y-3">
      <div><label className="label" htmlFor="inv-name">Nombre</label><input id="inv-name" name="name" required className="input" defaultValue={kept?.name} placeholder="Carla Pérez" /></div>
      <div><label className="label" htmlFor="inv-email">Email</label><input id="inv-email" name="email" required type="email" className="input" defaultValue={kept?.email} placeholder="carla@tunegocio.com" /></div>
      <p className="text-xs text-black/50">Permisos: empleado, solo validar bonos. Entra con su email (enlace de acceso, sin contraseña).</p>
      {state.status !== "idle" && (
        <p role={state.status === "ok" ? "status" : "alert"} className={`text-sm font-semibold ${state.status === "ok" ? "text-emerald-700" : "text-red-600"}`}>{state.message}</p>
      )}
      <button disabled={pending} className="btn-primary w-full">{pending ? "Enviando…" : "Enviar invitación"}</button>
    </form>
  );
}
