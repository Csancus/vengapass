"use client";

import Image from "next/image";
import QRCode from "qrcode";
import { redeemUrl } from "@/lib/redeem-url";
import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { FileDown } from "lucide-react";
import { useLang } from "@/components/lang";
import { fmtDate } from "@/lib/format";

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
  pdfUrl?: string;
}

const STATUS_C: Record<string, string> = {
  activo: "bg-emerald-100 text-emerald-700",
  canjeado: "bg-black/5 text-black/50",
  caducado: "bg-red-100 text-red-700",
  reembolsado: "bg-amber-100 text-amber-800",
};

const T = {
  es: {
    status: { activo: "Activo", canjeado: "Canjeado", caducado: "Caducado", reembolsado: "Reembolsado" } as Record<string, string>,
    gift: "Regalo",
    info: (h: string, o: string, d: string) => `A nombre de ${h} · Pedido ${o} · Válido hasta ${d}`,
    qr: (c: string) => `QR del bono ${c}`,
    pdf: "Descargar PDF",
  },
  en: {
    status: { activo: "Active", canjeado: "Redeemed", caducado: "Expired", reembolsado: "Refunded" } as Record<string, string>,
    gift: "Gift",
    info: (h: string, o: string, d: string) => `Issued to ${h} · Order ${o} · Valid until ${d}`,
    qr: (c: string) => `QR code for voucher ${c}`,
    pdf: "Download PDF",
  },
  fr: {
    status: { activo: "Actif", canjeado: "Utilisé", caducado: "Expiré", reembolsado: "Remboursé" } as Record<string, string>,
    gift: "Cadeau",
    info: (h: string, o: string, d: string) => `Au nom de ${h} · Commande ${o} · Valable jusqu’au ${d}`,
    qr: (c: string) => `Code QR du bon ${c}`,
    pdf: "Télécharger le PDF",
  },
  de: {
    status: { activo: "Aktiv", canjeado: "Eingelöst", caducado: "Abgelaufen", reembolsado: "Erstattet" } as Record<string, string>,
    gift: "Geschenk",
    info: (h: string, o: string, d: string) => `Ausgestellt auf ${h} · Bestellung ${o} · Gültig bis ${d}`,
    qr: (c: string) => `QR-Code für Gutschein ${c}`,
    pdf: "PDF herunterladen",
  },
  it: {
    status: { activo: "Attivo", canjeado: "Utilizzato", caducado: "Scaduto", reembolsado: "Rimborsato" } as Record<string, string>,
    gift: "Regalo",
    info: (h: string, o: string, d: string) => `Intestato a ${h} · Ordine ${o} · Valido fino al ${d}`,
    qr: (c: string) => `Codice QR del buono ${c}`,
    pdf: "Scarica il PDF",
  },
  ru: {
    status: { activo: "Активен", canjeado: "Использован", caducado: "Истёк", reembolsado: "Возвращён" } as Record<string, string>,
    gift: "Подарок",
    info: (h: string, o: string, d: string) => `На имя: ${h} · Заказ ${o} · Действует до ${d}`,
    qr: (c: string) => `QR-код купона ${c}`,
    pdf: "Скачать PDF",
  },
};

export function VoucherCard({ v }: { v: VoucherView }) {
  const { lang } = useLang();
  const x = T[lang];
  const [qr, setQr] = useState<string>("");
  useEffect(() => {
    QRCode.toDataURL(redeemUrl(v.code), { margin: 1, width: 240, color: { dark: "#1d1530", light: "#ffffff" } }).then(setQr);
  }, [v.code]);
  const st = v.status ?? "activo";
  const dim = v.status && v.status !== "activo";
  return (
    <div className={clsx("overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/5 sm:flex", dim && "opacity-70")}>
      <div className="relative h-36 sm:h-auto sm:w-44 sm:shrink-0">
        <Image src={v.image} alt="" fill sizes="176px" className="object-cover" />
        {v.gift && <span className="chip absolute left-3 top-3 bg-magenta-500 text-white">🎁 {x.gift}</span>}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <span className={clsx("chip", STATUS_C[st])}>{x.status[st]}</span>
          <h3 className="mt-2 font-display text-lg font-bold leading-snug">{v.title}</h3>
          <p className="text-sm text-black/55">{v.vendor}</p>
          <p className="mt-3 font-mono text-lg font-bold tracking-wider text-brand-700">{v.code}</p>
          <p className="mt-1 text-xs text-black/45">
            {x.info(v.holder, v.orderId, fmtDate(v.expiresAt, lang))}
          </p>
          {v.pdfUrl && (
            <a href={v.pdfUrl} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">
              <FileDown className="size-4" /> {x.pdf}
            </a>
          )}
        </div>
        <div className="relative mx-auto size-32 shrink-0 rounded-2xl border border-dashed border-black/15 p-2 sm:mx-0">
          {qr && <Image src={qr} alt={x.qr(v.code)} fill unoptimized className="p-2" />}
        </div>
      </div>
    </div>
  );
}
