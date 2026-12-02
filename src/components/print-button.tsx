"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label = "Descargar PDF / imprimir" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn-ghost btn-sm">
      <Printer className="size-4" /> {label}
    </button>
  );
}
