"use client";

import { useActionState, useEffect, useRef } from "react";
import { setPassword, type SetPasswordState } from "@/app/actions/auth";

const ERR: Record<string, string> = {
  short: "La contraseña es demasiado corta (mínimo 8 caracteres).",
  long: "La contraseña es demasiado larga (máximo 72 caracteres).",
  weak: "La contraseña debe tener letras y números.",
  mismatch: "Las contraseñas no coinciden.",
  same: "La nueva contraseña tiene que ser distinta de la actual.",
  auth: "Tu sesión ha caducado. Vuelve a entrar.",
  acting: "Estás viendo el panel de un negocio como administrador: aquí no se cambia ninguna contraseña. El negocio la elige desde su propia cuenta.",
  failed: "No hemos podido guardar la contraseña. Inténtalo de nuevo.",
};

/** Choose or change the password of the signed-in account (dashboard pages). */
export function PasswordForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState<SetPasswordState, FormData>(setPassword, { status: "idle" });
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status === "ok") form.current?.reset();
  }, [state]);
  return (
    <form ref={form} action={action} className="max-w-md space-y-4" data-testid="password-form">
      <input type="email" name="username" value={email} autoComplete="username" readOnly hidden />
      <div>
        <label className="label" htmlFor="password">Nueva contraseña</label>
        <input id="password" name="password" type="password" className="input" autoComplete="new-password" minLength={8} maxLength={72} required />
      </div>
      <div>
        <label className="label" htmlFor="password2">Repite la contraseña</label>
        <input id="password2" name="password2" type="password" className="input" autoComplete="new-password" minLength={8} maxLength={72} required />
      </div>
      <p className="text-xs text-black/50">Mínimo 8 caracteres, con letras y números. Después entras en vengapass.com/acceder con tu email y esta contraseña.</p>
      {state.status === "error" && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{ERR[state.code ?? "failed"]}</p>}
      {state.status === "ok" && <p role="status" className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800">Contraseña guardada. La próxima vez entra con tu email y esta contraseña.</p>}
      <button disabled={pending} className="btn-primary">{pending ? "Guardando…" : "Guardar contraseña"}</button>
    </form>
  );
}
