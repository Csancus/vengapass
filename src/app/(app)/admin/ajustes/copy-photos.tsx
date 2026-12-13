"use client";

import { useActionState } from "react";
import { copyWpPhotos, type CopyState } from "@/app/actions/media";

/** Admin › Ajustes: copy offer photos from the old WordPress into our storage, a batch per click. */
export function CopyPhotos({ left }: { left: number | null }) {
  const [state, action, pending] = useActionState<CopyState, FormData>(copyWpPhotos, { status: "idle" });
  const remaining = state.status === "ok" ? state.remaining : left;
  return (
    <form action={action} className="space-y-3" data-testid="copy-wp-photos">
      <p className="text-sm text-black/60">
        Las fotos de las ofertas importadas del WordPress antiguo se cargan todavía desde vengapass.com/wp-content. Cópialas a nuestro almacenamiento antes de cambiar el dominio.
      </p>
      {remaining === null ? (
        <p className="text-sm text-black/50">Necesita la base de datos conectada.</p>
      ) : (
        <p className="text-sm">
          Fotos pendientes de copiar: <b>{remaining}</b>
        </p>
      )}
      {state.status === "ok" && (
        <p role="status" className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          Copiadas: {state.copied}.{state.remaining ? " Pulsa otra vez para seguir." : " ¡Todas copiadas!"}
        </p>
      )}
      {state.failed?.length ? (
        <ul className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {state.failed.map((f) => <li key={f}>{f}</li>)}
        </ul>
      ) : null}
      {state.status === "error" && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{state.message}</p>}
      <button disabled={pending || remaining === 0 || remaining === null} className="btn-primary">
        {pending ? "Copiando…" : "Copiar fotos (hasta 12 por clic)"}
      </button>
    </form>
  );
}
