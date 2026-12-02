"use client";

import Link from "next/link";
import { demoToast } from "@/components/toast";
import type { Vendor } from "@/lib/types";

export function BusinessForm({ vendor: v, zones }: { vendor: Vendor; zones: { value: string; label: string }[] }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        demoToast("Datos del negocio guardados");
      }}
      className="grid gap-6 lg:grid-cols-[1.5fr_1fr]"
    >
      <div className="grid gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5 sm:grid-cols-2">
        <div className="sm:col-span-2"><label className="label">Nombre comercial</label><input className="input" defaultValue={v.name} /></div>
        <div className="sm:col-span-2"><label className="label">Descripción</label><textarea rows={4} className="input" defaultValue={v.description} /></div>
        <div className="sm:col-span-2"><label className="label">Dirección</label><input className="input" defaultValue={v.address} /></div>
        <div><label className="label">Zona</label><select className="input" defaultValue={v.zone}>{zones.map((z) => <option key={z.value} value={z.value}>{z.label}</option>)}</select></div>
        <div><label className="label">Teléfono</label><input className="input" defaultValue={v.phone} /></div>
        <div><label className="label">Web</label><input className="input" defaultValue={v.web} /></div>
        <div><label className="label">Instagram</label><input className="input" defaultValue={v.instagram} /></div>
        <div><label className="label">Horario</label><input className="input" defaultValue={v.hours} /></div>
        <div><label className="label">Idiomas</label><input className="input" defaultValue={v.languages.join(", ")} /></div>
        <div className="sm:col-span-2"><button className="btn-primary">Guardar</button></div>
      </div>
      <div className="space-y-4">
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5">
          <p className="font-bold">Datos fiscales</p>
          <div className="mt-3 space-y-3">
            <div><label className="label">Razón social</label><input className="input" placeholder="Empresa S.L." /></div>
            <div><label className="label">CIF / NIF</label><input className="input" placeholder="B00000000" /></div>
          </div>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5">
          <p className="font-bold">Documentos</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex justify-between"><span>Certificado de titularidad bancaria</span><span className="text-emerald-600">✓</span></li>
            <li className="flex justify-between"><span>Seguro de responsabilidad civil</span><span className="text-emerald-600">✓</span></li>
            <li className="flex justify-between"><span>Licencia de actividad</span><span className="text-amber-600">Pendiente</span></li>
          </ul>
        </div>
        <Link href={`/vendors/${v.slug}`} target="_blank" className="btn-ghost w-full">Ver mi página pública</Link>
      </div>
    </form>
  );
}
