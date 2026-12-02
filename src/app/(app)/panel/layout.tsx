import type { Metadata } from "next";
import { DashShell } from "@/components/dash";
import type { NavItem } from "@/components/dash-nav";
import { requireRole } from "@/lib/auth";
import { getVendor } from "@/lib/queries";

export const metadata: Metadata = { title: { default: "Panel del negocio", template: "%s · Panel | Vengapass" }, robots: { index: false } };

export default async function VendorLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["colaborador", "empleado"], "/panel");
  const v = getVendor(user.vendor!);
  const nav: NavItem[] =
    user.role === "empleado"
      ? [{ href: "/panel/canjear", label: "Validar bonos", icon: "ScanLine" }]
      : [
          { href: "/panel", label: "Resumen", icon: "LayoutDashboard" },
          { href: "/panel/canjear", label: "Validar bonos", icon: "ScanLine" },
          { href: "/panel/ofertas", label: "Mis ofertas", icon: "Tags" },
          { href: "/panel/ventas", label: "Ventas y bonos", icon: "Ticket" },
          { href: "/panel/cupones", label: "Cupones", icon: "TicketPercent" },
          { href: "/panel/pagos", label: "Pagos", icon: "Wallet" },
          { href: "/panel/contrato", label: "Contrato", icon: "FileText" },
          { href: "/panel/negocio", label: "Mi negocio", icon: "Store" },
          { href: "/panel/equipo", label: "Equipo", icon: "Users" },
        ];
  return (
    <DashShell user={user} nav={nav} area={v?.name ?? "Panel"}>
      {children}
    </DashShell>
  );
}
