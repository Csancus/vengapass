"use client";

import { useState } from "react";
import { StatusPill } from "@/components/dash-ui";
import { demoToast } from "@/components/toast";

/** Status cell + action buttons with local (demo) state. */
export function StatusActions({ initial, actions }: { initial: string; actions: { label: string; to: string; when?: string[]; tone?: "ok" | "danger" }[] }) {
  const [s, setS] = useState(initial);
  return (
    <div className="flex items-center justify-end gap-2">
      <StatusPill s={s} />
      {actions
        .filter((a) => !a.when || a.when.includes(s))
        .map((a) => (
          <button
            key={a.label}
            onClick={() => {
              setS(a.to);
              demoToast(a.label);
            }}
            className={
              a.tone === "danger"
                ? "rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-50"
                : "rounded-lg bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-brand-700"
            }
          >
            {a.label}
          </button>
        ))}
    </div>
  );
}

export function InlineSelect({ value, options, what }: { value: string; options: { value: string; label: string }[]; what: string }) {
  return (
    <select defaultValue={value} onChange={() => demoToast(what)} className="rounded-lg border border-black/10 bg-white px-2 py-1 text-xs">
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

export function DemoButton({ label, className = "btn-primary" }: { label: string; className?: string }) {
  return (
    <button onClick={() => demoToast(label)} className={className}>
      {label}
    </button>
  );
}
