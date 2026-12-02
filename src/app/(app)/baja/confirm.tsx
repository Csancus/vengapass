"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function Confirm({ e, t }: { e: string; t: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      className="btn-primary mt-6"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        const q = `e=${encodeURIComponent(e)}&t=${encodeURIComponent(t)}`;
        await fetch(`/api/unsubscribe?${q}`, { method: "POST" });
        router.replace(`/baja?${q}&ok=1`);
      }}
    >
      Darme de baja · Unsubscribe
    </button>
  );
}
