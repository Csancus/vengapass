"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Archive, ExternalLink, Pause, Pencil, Play } from "lucide-react";
import { setOfferStatus } from "@/app/actions/partners";
import { StatusPill, Table } from "@/components/dash-ui";
import { toast } from "@/components/toast";
import { eur, fmtDate, unoptimizedSrc } from "@/lib/format";

type Row = { id: number; slug: string; title: string; image: string; price: number; original: number; discount: number; sold: number; status: string; inReview?: boolean; publishAt?: string; photos?: number };

export function OffersTable({ rows, canSell = true }: { rows: Row[]; canSell?: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [confirm, setConfirm] = useState<number | null>(null);
  const run = (id: number, to: "publicada" | "pausada" | "archivada") =>
    start(async () => {
      const r = await setOfferStatus(id, to);
      toast(r.message ?? "Hecho", r.status === "ok" ? "ok" : "info");
      setConfirm(null);
      router.refresh();
    });
  const btn = "grid size-8 place-items-center rounded-lg hover:bg-mist disabled:opacity-40";
  return (
    <Table head={["Oferta", "Precio", "Descuento", "Vendidos", "Estado", ""]}>
      {rows.map((r) => (
        <tr key={r.id}>
          <td className="px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="relative size-12 shrink-0 overflow-hidden rounded-xl"><Image src={r.image} alt="" fill sizes="48px" unoptimized={unoptimizedSrc(r.image)} className="object-cover" /></span>
              <span>
                <span className="font-medium">{r.title}</span>
                {r.inReview && <span className="chip ml-2 bg-amber-100 px-2 py-0.5 text-[11px] text-amber-800">Cambios en revisión</span>}
                {r.publishAt && <span className="chip ml-2 bg-brand-50 px-2 py-0.5 text-[11px] text-brand-700">Programada · {fmtDate(r.publishAt)}</span>}
                {r.photos != null && r.photos > 1 && <span className="ml-2 text-[11px] text-black/40">{r.photos} fotos</span>}
              </span>
            </div>
          </td>
          <td className="px-5 py-3"><b>{eur(r.price)}</b> <span className="text-xs text-black/40 line-through">{eur(r.original)}</span></td>
          <td className="px-5 py-3">-{r.discount}%</td>
          <td className="px-5 py-3">{r.sold}</td>
          <td className="px-5 py-3"><StatusPill s={r.status} /></td>
          <td className="px-5 py-3">
            <div className="flex items-center justify-end gap-1">
              {r.status === "publicada" && (
                <button disabled={pending} onClick={() => run(r.id, "pausada")} title="Pausar" aria-label={`Pausar ${r.title}`} className={btn}><Pause className="size-4" /></button>
              )}
              {r.status === "pausada" && canSell && (
                <button disabled={pending} onClick={() => run(r.id, "publicada")} title="Activar" aria-label={`Activar ${r.title}`} className={btn}><Play className="size-4" /></button>
              )}
              {r.status === "pausada" &&
                (confirm === r.id ? (
                  <span className="flex items-center gap-1 text-xs">
                    <span className="text-black/60">¿Archivar? Los bonos vendidos siguen siendo válidos.</span>
                    <button disabled={pending} onClick={() => run(r.id, "archivada")} className="rounded-lg px-2 py-1 font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-50">Archivar</button>
                    <button onClick={() => setConfirm(null)} className="rounded-lg px-2 py-1 ring-1 ring-black/10">No</button>
                  </span>
                ) : (
                  <button disabled={pending} onClick={() => setConfirm(r.id)} title="Archivar" aria-label={`Archivar ${r.title}`} className={btn}><Archive className="size-4" /></button>
                ))}
              {canSell && r.status !== "archivada" && (
                <Link href={`/panel/ofertas/nueva?editar=${r.id}`} title="Editar" aria-label={`Editar ${r.title}`} className={btn}><Pencil className="size-4" /></Link>
              )}
              {r.status !== "archivada" && <Link href={`/producto/${r.slug}`} target="_blank" title="Ver" className={btn}><ExternalLink className="size-4" /></Link>}
            </div>
          </td>
        </tr>
      ))}
    </Table>
  );
}
