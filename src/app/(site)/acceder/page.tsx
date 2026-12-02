import type { Metadata } from "next";
import { Shield, Store, ScanLine, PenSquare, User } from "lucide-react";
import { demoLogin } from "@/app/actions/auth";
import { ROLE_LABEL } from "@/lib/auth";
import { users } from "@/lib/data/ops";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Acceder", robots: { index: false } };

const ICON = { admin: Shield, editor: PenSquare, colaborador: Store, empleado: ScanLine, cliente: User };
const WHAT: Record<string, string> = {
  admin: "Solicitudes, negocios, ofertas, pedidos, pagos y SEO",
  editor: "Landings SEO, blog y moderación de ofertas",
  colaborador: "Panel del negocio: ofertas, ventas, pagos y equipo",
  empleado: "Solo validar bonos con QR o código",
  cliente: "Mis bonos con QR, pedidos y perfil",
};

export default async function Login({ searchParams }: PageProps<"/acceder">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "";
  return (
    <section className="bg-grain">
      <div className="container-x grid gap-10 py-12 lg:grid-cols-2 lg:py-20">
        <div className="card mx-auto w-full max-w-md p-8">
          <h1 className="text-3xl font-extrabold">Acceder</h1>
          <p className="mt-1 text-sm text-black/55">Entra en tu cuenta de cliente o en el panel de tu negocio.</p>
          <LoginForm next={next} />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-magenta-500">Vista previa</p>
          <h2 className="mt-2 text-3xl font-extrabold">Prueba cada rol con un clic</h2>
          <p className="mt-2 text-black/60">Cuentas de demostración. Contraseña para todas: <code className="rounded bg-white px-1.5 py-0.5 font-mono">demo</code></p>
          <div className="mt-6 space-y-3">
            {users.map((u) => {
              const Icon = ICON[u.role];
              return (
                <form key={u.id} action={demoLogin}>
                  <input type="hidden" name="userId" value={u.id} />
                  <input type="hidden" name="next" value={next} />
                  <button className="group flex w-full items-center gap-4 rounded-3xl bg-white p-4 text-left shadow-card ring-1 ring-black/5 transition hover:shadow-lift hover:ring-brand-300">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 text-white"><Icon className="size-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display font-bold">{ROLE_LABEL[u.role]}</span>
                      <span className="block truncate text-xs text-black/50">{u.email} · {WHAT[u.role]}</span>
                    </span>
                    <span className="text-sm font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100">Entrar →</span>
                  </button>
                </form>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
