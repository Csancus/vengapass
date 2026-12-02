"use client";

import Image from "next/image";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { clsx } from "clsx";

export interface VoucherView {
  code: string;
  title: string;
  vendor: string;
  image: string;
  holder: string;
  expiresAt: string;
  orderId: string;
  status?: "activo" | "canjeado" | "caducado" | "reembolsado";
  gift?: boolean;
  price?: number;
}

const STATUS: Record<string, { l: string; c: string }> = {
  activo: { l: "Activo", c: "bg-emerald-100 text-emerald-700" },
  canjeado: { l: "Canjeado", c: "bg-black/5 text-black/50" },
  caducado: { l: "Caducado", c: "bg-red-100 text-red-700" },
  reembolsado: { l: "Reembolsado", c: "bg-amber-100 text-amber-800" },
};

export function VoucherCard({ v }: { v: VoucherView }) {
  const [qr, setQr] = useState<string>("");
  useEffect(() => {
    QRCode.toDataURL(v.code, { margin: 1, width: 240, color: { dark: "#1d1530", light: "#ffffff" } }).then(setQr);
  }, [v.code]);
  const s = STATUS[v.status ?? "activo"];
  const dim = v.status && v.status !== "activo";
  return (
    <div className={clsx("overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/5 sm:flex", dim && "opacity-70")}>
      <div className="relative h-36 sm:h-auto sm:w-44 sm:shrink-0">
        <Image src={v.image} alt="" fill sizes="176px" className="object-cover" />
        {v.gift && <span className="chip absolute left-3 top-3 bg-magenta-500 text-white">🎁 Regalo</span>}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <span className={clsx("chip", s.c)}>{s.l}</span>
          <h3 className="mt-2 font-display text-lg font-bold leading-snug">{v.title}</h3>
          <p className="text-sm text-black/55">{v.vendor}</p>
          <p className="mt-3 font-mono text-lg font-bold tracking-wider text-brand-700">{v.code}</p>
          <p className="mt-1 text-xs text-black/45">
            A nombre de {v.holder} · Pedido {v.orderId} · Válido hasta {new Date(v.expiresAt).toLocaleDateString("es-ES")}
          </p>
        </div>
        <div className="relative mx-auto size-32 shrink-0 rounded-2xl border border-dashed border-black/15 p-2 sm:mx-0">
          {qr && <Image src={qr} alt={`QR del bono ${v.code}`} fill unoptimized className="p-2" />}
        </div>
      </div>
    </div>
  );
}
