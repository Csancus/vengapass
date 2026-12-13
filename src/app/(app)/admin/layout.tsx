import type { Metadata } from "next";
import { DashShell } from "@/components/dash";
import type { NavItem } from "@/components/dash-nav";
import { requireRole } from "@/lib/auth";
import { list } from "@/lib/partners/store";
import { offers } from "@/lib/data/catalog";

export const metadata: Metadata = { title: { default: "Administración", template: "%s · Admin | Vengapass" }, robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["admin", "editor"], "/admin");
  const [apps, subs, fbs] = await Promise.all([list("application"), list("offer"), list("feedback")]);
  const newApps = apps.filter((a) => a.status === "nueva").length;
  const pendingOffers = offers.filter((o) => o.status === "pendiente").length + subs.filter((o) => o.status === "pendiente").length;
  const newFeedback = fbs.filter((f) => f.status === "nueva").length;
  const all: (NavItem & { roles: string[] })[] = [
    { href: "/admin", label: "Resumen", icon: "LayoutDashboard", roles: ["admin", "editor"] },
    { href: "/admin/solicitudes", label: "Solicitudes", icon: "Inbox", badge: newApps, roles: ["admin"] },
    { href: "/admin/negocios", label: "Negocios", icon: "Building2", roles: ["admin"] },
    { href: "/admin/ofertas", label: "Ofertas", icon: "Tags", badge: pendingOffers, roles: ["admin", "editor"] },
    { href: "/admin/pedidos", label: "Pedidos", icon: "ShoppingCart", roles: ["admin"] },
    { href: "/admin/bonos", label: "Bonos", icon: "Ticket", roles: ["admin"] },
    { href: "/admin/cupones", label: "Cupones", icon: "TicketPercent", roles: ["admin"] },
    { href: "/admin/pagos", label: "Pagos a negocios", icon: "Wallet", roles: ["admin"] },
    { href: "/admin/opiniones", label: "Opiniones", icon: "Star", badge: newFeedback, roles: ["admin", "editor"] },
    { href: "/admin/emails", label: "Emails", icon: "Mail", roles: ["admin"] },
    { href: "/admin/usuarios", label: "Usuarios y roles", icon: "UserCog", roles: ["admin"] },
    { href: "/admin/actividad", label: "Actividad", icon: "History", roles: ["admin"] },
    { href: "/admin/seo", label: "SEO y landings", icon: "MapPinned", roles: ["admin", "editor"] },
    { href: "/admin/blog", label: "Blog", icon: "FileText", roles: ["admin", "editor"] },
    { href: "/admin/ajustes", label: "Ajustes", icon: "Settings", roles: ["admin"] },
    { href: "/admin/contrasena", label: "Contraseña", icon: "KeyRound", roles: ["admin", "editor"] },
  ];
  const nav: NavItem[] = all.filter((n) => n.roles.includes(user.role)).map((n) => ({ href: n.href, label: n.label, icon: n.icon, badge: n.badge }));
  return (
    <DashShell user={user} nav={nav} area={user.role === "admin" ? "Administración" : "Contenido"}>
      {children}
    </DashShell>
  );
}
