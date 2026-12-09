"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestBusinessChange, saveBusiness } from "@/app/actions/panel";
import type { FormState } from "@/app/actions/partners";
import type { Vendor } from "@/lib/types";

const Msg = ({ s }: { s: FormState }) =>
  s.status === "idle" ? null : (
    <p role={s.status === "ok" ? "status" : "alert"} className={`rounded-xl px-3 py-2 text-sm font-semibold ${s.status === "ok" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{s.message}</p>
  );

export function BusinessForm({ vendor: v, zones, legal }: { vendor: Vendor; zones: { value: string; label: string }[]; legal?: { name: string; taxId: string } }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveBusiness, { status: "idle" });
  const [req, reqAction, reqPending] = useActionState<FormState, FormData>(requestBusinessChange, { status: "idle" });
  // After an error the form keeps what was typed; after saving it shows the stored data.
  const val = (k: string, stored: string) => (state.status === "error" && state.values?.[k] !== undefined ? state.values[k] : stored);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <form action={action} key={state.status === "ok" ? JSON.stringify(v) : "edit"} className="grid gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label" htmlFor="bz-name">Nombre comercial</label>
          <input id="bz-name" className="input bg-mist" value={v.name} readOnly placeholder="Bar La Terraza" />
          <p className="mt-1 text-xs text-black/40">El nombre y la categoría los cambia el equipo de Vengapass (pídelo a la derecha).</p>
        </div>
        <div className="sm:col-span-2"><label className="label" htmlFor="bz-description">Descripción</label><textarea id="bz-description" name="description" rows={4} className="input" defaultValue={val("description", v.description)} placeholder="Cocina canaria de mercado con terraza y vistas al mar." /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="bz-address">Dirección</label><input id="bz-address" name="address" className="input" defaultValue={val("address", v.address)} placeholder="Calle Londres 3, 38660 Costa Adeje" /></div>
        <div><label className="label" htmlFor="bz-zone">Zona</label><select id="bz-zone" name="zone" className="input" defaultValue={val("zone", v.zone)}>{zones.map((z) => <option key={z.value} value={z.value}>{z.label}</option>)}</select></div>
        <div><label className="label" htmlFor="bz-phone">Teléfono</label><input id="bz-phone" name="phone" className="input" defaultValue={val("phone", v.phone)} placeholder="+34 922 000 000" /></div>
        <div><label className="label" htmlFor="bz-web">Web</label><input id="bz-web" name="web" className="input" defaultValue={val("web", v.web ?? "")} placeholder="https://…" /></div>
        <div><label className="label" htmlFor="bz-instagram">Instagram</label><input id="bz-instagram" name="instagram" className="input" defaultValue={val("instagram", v.instagram ?? "")} placeholder="@tunegocio" /></div>
        <div><label className="label" htmlFor="bz-facebook">Facebook</label><input id="bz-facebook" name="facebook" className="input" defaultValue={val("facebook", v.facebook ?? "")} placeholder="https://facebook.com/…" /></div>
        <div><label className="label" htmlFor="bz-hours">Horario</label><input id="bz-hours" name="hours" className="input" defaultValue={val("hours", v.hours)} placeholder="L–D 10:00–22:00" /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="bz-languages">Idiomas (separados por comas)</label><input id="bz-languages" name="languages" className="input" defaultValue={val("languages", v.languages.join(", "))} placeholder="Español, English, Deutsch" /></div>
        <div className="space-y-3 sm:col-span-2">
          <Msg s={state} />
          <button disabled={pending} className="btn-primary">{pending ? "Guardando…" : "Guardar"}</button>
        </div>
      </form>
      <div className="space-y-4">
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5">
          <p className="font-bold">Datos fiscales y del contrato</p>
          <dl className="mt-3 space-y-1 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-black/50">Razón social</dt><dd>{legal?.name || "—"}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-black/50">CIF / NIF</dt><dd>{legal?.taxId || "—"}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-black/50">Comisión</dt><dd>{v.commission} %</dd></div>
          </dl>
          <form action={reqAction} className="mt-4 space-y-2">
            <label className="label" htmlFor="bz-request">Pedir un cambio (nombre, categoría, datos fiscales)</label>
            <textarea id="bz-request" name="request" rows={3} className="input text-sm" placeholder="Qué quieres cambiar y por qué" />
            <Msg s={req} />
            <button disabled={reqPending} className="btn-ghost w-full">{reqPending ? "Enviando…" : "Enviar solicitud"}</button>
          </form>
        </div>
        <Link href={`/vendors/${v.slug}`} target="_blank" className="btn-ghost w-full">Ver mi página pública</Link>
      </div>
    </div>
  );
}
