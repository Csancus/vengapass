"use client";

import { CheckCircle2, Info } from "lucide-react";
import { useEffect, useState } from "react";

type T = { id: number; text: string; kind: "ok" | "info" };
let push: ((t: Omit<T, "id">) => void) | null = null;

export function toast(text: string, kind: T["kind"] = "ok") {
  push?.({ text, kind });
}
export const demoToast = (what: string) => toast(`${what} · Modo demo: el cambio no se guarda en la base de datos.`, "info");

export function Toaster() {
  const [list, setList] = useState<T[]>([]);
  useEffect(() => {
    push = (t) => {
      const id = Date.now() + Math.random();
      setList((l) => [...l, { ...t, id }]);
      setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 4200);
    };
    return () => {
      push = null;
    };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4">
      {list.map((t) => (
        <div key={t.id} className="pointer-events-auto flex max-w-md items-start gap-2.5 rounded-2xl bg-ink px-4 py-3 text-sm text-white shadow-2xl">
          {t.kind === "ok" ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" /> : <Info className="mt-0.5 size-4 shrink-0 text-sky-300" />}
          <span>{t.text}</span>
        </div>
      ))}
    </div>
  );
}
