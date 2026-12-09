"use client";

import { useActionState, useState } from "react";
import { markNoShow, type FormState } from "@/app/actions/commerce";

/** Contract clause 4: staff mark a voucher redeemed for a no-show, with the order/booking reference. */
export function NoShowButton({ code, orderId }: { code: string; orderId: string }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<FormState, FormData>(markNoShow, null);
  if (state?.ok) return <span className="text-xs font-semibold text-emerald-700">Canjeado (no-show)</span>;
  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className="whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ring-black/10 hover:bg-mist">
        No-show
      </button>
    );
  return (
    <form action={action} className="flex min-w-[260px] flex-col gap-1.5">
      <input type="hidden" name="code" value={code} />
      <label className="text-[11px] font-semibold text-black/55" htmlFor={`ns-${code}`}>Nº de pedido o referencia de la reserva</label>
      <div className="flex gap-1.5">
        <input id={`ns-${code}`} name="reference" required minLength={3} maxLength={80} defaultValue={orderId} placeholder="VP48213 o RES-2291" className="input h-8 flex-1 py-1 text-xs" />
        <button disabled={pending} className="rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-brand-700">Marcar canjeado</button>
        <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-2 py-1 text-xs text-black/50">✕</button>
      </div>
      {state?.error && <p role="alert" className="text-xs font-semibold text-red-600">{state.error}</p>}
    </form>
  );
}
