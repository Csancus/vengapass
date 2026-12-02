"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@/components/toast";
import type { FormState } from "@/app/actions/partners";

/** run must be a (bound) server action: plain closures cannot cross from server to client. */
type Act = { label: string; run: (note: string) => Promise<FormState>; tone?: "ok" | "danger" | "ghost"; needsNote?: string };

/** Buttons that call server actions; actions with needsNote open an inline text box first (no browser dialogs). */
export function ReviewActions({ actions }: { actions: Act[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [open, setOpen] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const go = (a: Act) =>
    start(async () => {
      const r = await a.run(note);
      toast(r.message ?? (r.status === "ok" ? "Hecho" : "Error"), r.status === "ok" ? "ok" : "info");
      setOpen(null);
      setNote("");
      router.refresh();
    });
  const cls = (t?: Act["tone"]) =>
    t === "danger"
      ? "rounded-lg px-3 py-1.5 text-xs font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-50"
      : t === "ghost"
        ? "rounded-lg px-3 py-1.5 text-xs font-semibold ring-1 ring-black/10 hover:bg-mist"
        : "rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700";
  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex flex-wrap justify-end gap-2">
        {actions.map((a, i) => (
          <button key={a.label} type="button" disabled={pending} onClick={() => (a.needsNote ? setOpen(open === i ? null : i) : go(a))} className={cls(a.tone)}>
            {a.label}
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="w-full max-w-sm">
          <textarea autoFocus value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="input text-xs" placeholder={actions[open].needsNote} aria-label={actions[open].needsNote} />
          <div className="mt-1 flex justify-end gap-2">
            <button type="button" className={cls("ghost")} onClick={() => setOpen(null)}>Cancelar</button>
            <button type="button" disabled={pending} className={cls(actions[open].tone)} onClick={() => go(actions[open])}>Confirmar</button>
          </div>
        </div>
      )}
    </div>
  );
}
