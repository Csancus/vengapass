import type { Metadata } from "next";
import { DashShell } from "@/components/dash";
import type { NavItem } from "@/components/dash-nav";
import { requireRole } from "@/lib/auth";
import { getVendor } from "@/lib/queries";
import { stopActingAs } from "@/app/actions/act-as";

export const metadata: Metadata = { title: { default: "Panel del negocio", template: "%s · Panel | Vengapass" }, robots: { index: false } };

export default async function VendorLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["colaborador", "empleado"], "/panel");
  const v = getVendor(user.vendor!);
  const nav: NavItem[] =
    user.role === "empleado"
      ? [
          { href: "/panel/canjear", label: "Validar bonos", icon: "ScanLine" },
          { href: "/panel/contrasena", label: "Contraseña", icon: "KeyRound" },
        ]
      : [
          { href: "/panel", label: "Resumen", icon: "LayoutDashboard" },
          { href: "/panel/canjear", label: "Validar bonos", icon: "ScanLine" },
          { href: "/panel/ofertas", label: "Mis ofertas", icon: "Tags" },
          { href: "/panel/ventas", label: "Ventas y bonos", icon: "Ticket" },
          { href: "/panel/cupones", label: "Cupones", icon: "TicketPercent" },
          { href: "/panel/pagos", label: "Pagos", icon: "Wallet" },
          { href: "/panel/opiniones", label: "Opiniones", icon: "Star" },
          { href: "/panel/contrato", label: "Contrato", icon: "FileText" },
          { href: "/panel/negocio", label: "Mi negocio", icon: "Store" },
          { href: "/panel/equipo", label: "Equipo", icon: "Users" },
          { href: "/panel/contrasena", label: "Contraseña", icon: "KeyRound" },
        ];
  return (
    <DashShell user={user} nav={nav} area={v?.name ?? "Panel"}>
      {user.impersonating && (
        <form action={stopActingAs} role="status" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-plum-600 px-4 py-3 text-sm text-white" data-testid="acting-as">
          <span>Estás viendo el panel de <b>{v?.name ?? user.vendor}</b> como administrador ({user.impersonating}). Lo que publiques aquí sale publicado directamente.</span>
          <button className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-plum-600">Volver al admin</button>
        </form>
      )}
      {(v?.status === "baja" || v?.status === "cerrado") && user.role === "colaborador" && (
        <p role="status" className="mb-6 rounded-2xl bg-orange-50 px-4 py-3 text-sm text-orange-900">
          {v.status === "baja" ? "Baja en curso" : "Cuenta cerrada"}: tus ofertas no se venden. Los bonos vendidos siguen siendo válidos: valídalos en «Validar bonos».
        </p>
      )}
      {children}
    </DashShell>
  );
}
