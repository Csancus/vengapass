import type { Metadata } from "next";
import { Shield, Store, ScanLine, PenSquare, User } from "lucide-react";
import { demoLogin } from "@/app/actions/auth";
import { users } from "@/lib/data/ops";
import type { Lang } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/paths";
import { supabaseEnabled } from "@/lib/supabase/server";
import type { Role } from "@/lib/types";
import { LoginForm } from "./login-form";

type Copy = { title: string; sub: string; preview: string; tryH: string; tryP: string; enter: string; role: Record<Role, string>; what: Record<Role, string> };

const T: Record<Lang, Copy> = {
  es: {
    title: "Acceder",
    sub: "Entra en tu cuenta de cliente o en el panel de tu negocio.",
    preview: "Vista previa",
    tryH: "Prueba cada rol con un clic",
    tryP: "Cuentas de demostración. También puedes escribir su email a la izquierda.",
    enter: "Entrar →",
    role: { admin: "Administrador", editor: "Editor de contenido", colaborador: "Colaborador (negocio)", empleado: "Empleado del negocio", cliente: "Cliente" },
    what: {
      admin: "Solicitudes, negocios, ofertas, pedidos, pagos y SEO",
      editor: "Landings SEO, blog y moderación de ofertas",
      colaborador: "Panel del negocio: ofertas, ventas, pagos y equipo",
      empleado: "Solo validar bonos con QR o código",
      cliente: "Mis bonos con QR, pedidos y perfil",
    },
  },
  en: {
    title: "Log in",
    sub: "Log in to your customer account or your business dashboard.",
    preview: "Preview",
    tryH: "Try each role with one click",
    tryP: "Demo accounts. You can also type their email on the left.",
    enter: "Enter →",
    role: { admin: "Administrator", editor: "Content editor", colaborador: "Partner (business)", empleado: "Business staff", cliente: "Customer" },
    what: {
      admin: "Applications, businesses, deals, orders, payouts and SEO",
      editor: "SEO landings, blog and deal moderation",
      colaborador: "Business dashboard: deals, sales, payouts and team",
      empleado: "Only redeem vouchers by QR or code",
      cliente: "My vouchers with QR, orders and profile",
    },
  },
};

const ICON = { admin: Shield, editor: PenSquare, colaborador: Store, empleado: ScanLine, cliente: User };

export async function generateMetadata({ params }: PageProps<"/[lang]/acceder">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, robots: { index: false }, alternates: alternates(lang, "/acceder") };
}

export default async function Login({ params, searchParams }: PageProps<"/[lang]/acceder">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "";
  // Demo accounts are shown on previews (and always while the database is not connected).
  const showDemo = !supabaseEnabled || process.env.SITE_INDEXABLE !== "1";
  return (
    <section className="bg-grain">
      <div className="container-x grid gap-10 py-12 lg:grid-cols-2 lg:py-20">
        <div className="card mx-auto w-full max-w-md p-8">
          <h1 className="text-3xl font-extrabold">{t.title}</h1>
          <p className="mt-1 text-sm text-black/55">{t.sub}</p>
          <LoginForm next={next} linkError={sp.error === "link"} />
        </div>
        {showDemo && (
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-magenta-500">{t.preview}</p>
            <h2 className="mt-2 text-3xl font-extrabold">{t.tryH}</h2>
            <p className="mt-2 text-black/60">{t.tryP}</p>
            <div className="mt-6 space-y-3">
              {users.map((u) => {
                const Icon = ICON[u.role];
                return (
                  <form key={u.id} action={demoLogin}>
                    <input type="hidden" name="userId" value={u.id} />
                    <input type="hidden" name="next" value={next || (u.role === "cliente" && lang === "en" ? "/en/account" : "")} />
                    <button className="group flex w-full items-center gap-4 rounded-3xl bg-white p-4 text-left shadow-card ring-1 ring-black/5 transition hover:shadow-lift hover:ring-brand-300">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 text-white">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display font-bold">{t.role[u.role]}</span>
                        <span className="block truncate text-xs text-black/50">
                          {u.email} · {t.what[u.role]}
                        </span>
                      </span>
                      <span className="text-sm font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100">{t.enter}</span>
                    </button>
                  </form>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
