"use client";

import { demoToast } from "@/components/toast";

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
