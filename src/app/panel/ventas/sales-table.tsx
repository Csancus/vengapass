"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { StatusPill, Table } from "@/components/dash-ui";
import { eur } from "@/lib/format";

type Row = { code: string; orderId: string; holder: string; offer: string; price: number; status: string; purchased: string; expires: string };

export function SalesTable({ rows }: { rows: Row[] }) {
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const list = useMemo(
    () => rows.filter((r) => (!status || r.status === status) && (!q || `${r.code} ${r.orderId} ${r.holder}`.toLowerCase().includes(q.toLowerCase()))),
    [rows, status, q],
  );
  const csv = () => {
    const head = "codigo;pedido;cliente;oferta;precio;estado;compra;caduca";
    const body = list.map((r) => [r.code, r.orderId, r.holder, r.offer, r.price, r.status, r.purchased, r.expires].join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([`﻿${head}\n${body}`], { type: "text/csv" }));
    a.download = "vengapass-ventas.csv";
    a.click();
  };
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar código, pedido o cliente" className="input max-w-xs" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input max-w-44">
          <option value="">Todos los estados</option>
          <option value="activo">Activo</option>
          <option value="canjeado">Canjeado</option>
          <option value="caducado">Caducado</option>
          <option value="reembolsado">Reembolsado</option>
        </select>
        <span className="text-sm text-black/50">{list.length} bonos</span>
        <button onClick={csv} className="btn-ghost btn-sm ml-auto"><Download className="size-3.5" /> Exportar CSV</button>
      </div>
      <Table head={["Pedido", "Código", "Cliente", "Oferta", "Precio", "Compra", "Caduca", "Estado"]}>
        {list.slice(0, 100).map((r) => (
          <tr key={r.code}>
            <td className="px-5 py-2.5 font-mono text-xs font-semibold">{r.orderId}</td>
            <td className="px-5 py-2.5 font-mono text-xs text-black/40">{r.status === "activo" ? "VP-••••-" + r.code.slice(-4) : r.code}</td>
            <td className="px-5 py-2.5">{r.holder}</td>
            <td className="px-5 py-2.5">{r.offer}</td>
            <td className="px-5 py-2.5">{eur(r.price)}</td>
            <td className="px-5 py-2.5 text-xs">{r.purchased}</td>
            <td className="px-5 py-2.5 text-xs">{r.expires}</td>
            <td className="px-5 py-2.5"><StatusPill s={r.status} /></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
