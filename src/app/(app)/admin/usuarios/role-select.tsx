"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setUserRole } from "@/app/actions/lifecycle";
import { toast } from "@/components/toast";

export function RoleSelect({ userId, value, options, label }: { userId: string; value: string; options: { value: string; label: string }[]; label: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <select
      aria-label={label}
      defaultValue={value}
      disabled={pending}
      onChange={(e) => {
        const role = e.target.value;
        start(async () => {
          const r = await setUserRole(userId, role);
          toast(r.message ?? "Hecho", r.status === "ok" ? "ok" : "info");
          if (r.status !== "ok") e.target.value = value;
          router.refresh();
        });
      }}
      className="rounded-lg border border-black/10 bg-white px-2 py-1 text-xs"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}
