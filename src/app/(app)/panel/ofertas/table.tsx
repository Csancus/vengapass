"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Pause, Pencil, Play } from "lucide-react";
import { StatusPill, Table } from "@/components/dash-ui";
import { demoToast } from "@/components/toast";
import { eur } from "@/lib/format";

type Row = { id: number; slug: string; title: string; image: string; price: number; original: number; discount: number; sold: number; status: string };

export function OffersTable({ rows: initial }: { rows: Row[] }) {
  const [rows, setRows] = useState(initial);
  const toggle = (id: number) => {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status: x.status === "pausada" ? "publicada" : "pausada" } : x)));
    demoToast("Estado de la oferta actualizado");
  };
  return (
    <Table head={["Oferta", "Precio", "Descuento", "Vendidos", "Estado", ""]}>
      {rows.map((r) => (
        <tr key={r.id}>
          <td className="px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="relative size-12 shrink-0 overflow-hidden rounded-xl"><Image src={r.image} alt="" fill sizes="48px" className="object-cover" /></span>
              <span className="font-medium">{r.title}</span>
            </div>
          </td>
          <td className="px-5 py-3"><b>{eur(r.price)}</b> <span className="text-xs text-black/40 line-through">{eur(r.original)}</span></td>
          <td className="px-5 py-3">-{r.discount}%</td>
          <td className="px-5 py-3">{r.sold}</td>
          <td className="px-5 py-3"><StatusPill s={r.status} /></td>
          <td className="px-5 py-3">
            <div className="flex justify-end gap-1">
              {r.status !== "pendiente" && (
                <button onClick={() => toggle(r.id)} title={r.status === "pausada" ? "Activar" : "Pausar"} className="grid size-8 place-items-center rounded-lg hover:bg-mist">
                  {r.status === "pausada" ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
              )}
              <Link href={`/panel/ofertas/nueva?editar=${r.id}`} title="Editar" className="grid size-8 place-items-center rounded-lg hover:bg-mist"><Pencil className="size-4" /></Link>
              <Link href={`/producto/${r.slug}`} target="_blank" title="Ver" className="grid size-8 place-items-center rounded-lg hover:bg-mist"><ExternalLink className="size-4" /></Link>
            </div>
          </td>
        </tr>
      ))}
    </Table>
  );
}
