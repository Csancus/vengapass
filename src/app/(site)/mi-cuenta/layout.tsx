import type { Metadata } from "next";
import { logout } from "@/app/actions/auth";
import { AccountTabs } from "./tabs";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = { title: "Mi cuenta", robots: { index: false } };

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(["cliente", "admin", "editor", "colaborador", "empleado"], "/mi-cuenta");
  return (
    <div className="container-x py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-black/50">Hola,</p>
          <h1 className="text-3xl font-extrabold">{user.name}</h1>
        </div>
        <form action={logout}><button className="btn-ghost btn-sm">Cerrar sesión</button></form>
      </div>
      <AccountTabs />
      <div className="mt-8">{children}</div>
    </div>
  );
}
