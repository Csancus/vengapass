"use client";

import { demoToast } from "@/components/toast";

export function InviteForm() {
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        demoToast("Invitación enviada");
        e.currentTarget.reset();
      }}
    >
      <div><label className="label">Nombre</label><input required className="input" /></div>
      <div><label className="label">Email</label><input required type="email" className="input" /></div>
      <div>
        <label className="label">Permisos</label>
        <select className="input"><option>Empleado: solo validar bonos</option><option>Gerente: ofertas y ventas (sin pagos)</option></select>
      </div>
      <button className="btn-primary w-full">Enviar invitación</button>
    </form>
  );
}
