"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@/components/toast";
import type { BlogResult } from "@/app/actions/blog";

type Act = { label: string; run: () => Promise<BlogResult>; tone?: "ghost" | "danger"; confirm?: boolean };

/** Row buttons for the blog list. Destructive ones ask inline (no browser dialogs). */
export function BlogRowActions({ actions, viewUrl }: { actions: Act[]; viewUrl?: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [ask, setAsk] = useState<number | null>(null);
  const go = (a: Act) =>
    start(async () => {
      const r = await a.run();
      toast(r.message ?? (r.status === "ok" ? "Hecho" : "Error"), r.status === "ok" ? "ok" : "info");
      setAsk(null);
      router.refresh();
    });
  const cls = (t?: Act["tone"]) =>
    t === "danger"
      ? "rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-50"
      : t === "ghost"
        ? "rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ring-black/10 hover:bg-mist"
        : "rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-brand-700";
  return (
    <div className="flex flex-wrap justify-end gap-1.5">
      {viewUrl && <a href={viewUrl} target="_blank" className={cls("ghost")}>Ver</a>}
      {actions.map((a, i) =>
        ask === i ? (
          <span key={a.label} className="inline-flex gap-1">
            <button type="button" disabled={pending} className={cls("danger")} onClick={() => go(a)}>¿Seguro?</button>
            <button type="button" className={cls("ghost")} onClick={() => setAsk(null)}>No</button>
          </span>
        ) : (
          <button key={a.label} type="button" disabled={pending} className={cls(a.tone)} onClick={() => (a.confirm ? setAsk(i) : go(a))}>
            {a.label}
          </button>
        ),
      )}
    </div>
  );
}
