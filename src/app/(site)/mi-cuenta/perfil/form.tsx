"use client";

import { demoToast } from "@/components/toast";

export function ProfileForm({ name, email, city }: { name: string; email: string; city: string }) {
  return (
    <form
      className="card grid max-w-2xl gap-4 p-6 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        demoToast("Perfil actualizado");
      }}
    >
      <div><label className="label">Nombre</label><input className="input" defaultValue={name} /></div>
      <div><label className="label">Email</label><input className="input" type="email" defaultValue={email} /></div>
      <div><label className="label">Municipio</label><input className="input" defaultValue={city} /></div>
      <div>
        <label className="label">Idioma</label>
        <select className="input" defaultValue="es"><option value="es">Español</option><option value="en">English</option><option value="de">Deutsch</option></select>
      </div>
      <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" defaultChecked className="accent-brand-600" /> Quiero recibir ofertas por email</label>
      <div className="flex gap-3 sm:col-span-2">
        <button className="btn-primary">Guardar cambios</button>
        <button type="button" onClick={() => demoToast("Solicitud de borrado enviada")} className="btn-ghost text-red-600">Eliminar mi cuenta</button>
      </div>
    </form>
  );
}
