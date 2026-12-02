import Link from "next/link";
import { Lock, Mail } from "lucide-react";
import { categories, zones } from "@/lib/data/catalog";
import { SITE } from "@/lib/queries";
import { Logo } from "./ui";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo white className="h-9" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Bonos de descuento en negocios locales de Tenerife. {SITE.tagline}.
          </p>
          <a href={`mailto:${SITE.email}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-sun-400">
            <Mail className="size-4" /> {SITE.email}
          </a>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs">
            <Lock className="size-3.5" /> Pagos seguros con Stripe · Visa · Mastercard · Apple Pay
          </p>
        </div>
        <div>
          <h3 className="mb-3 font-display text-sm font-bold text-white">Categorías</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/categoria-producto/${c.slug}`} className="hover:text-white">{c.name}</Link>
              </li>
            ))}
            <li><Link href="/regalos-tenerife" className="hover:text-white">Regalos</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-display text-sm font-bold text-white">Zonas de Tenerife</h3>
          <ul className="space-y-2 text-sm">
            {zones.slice(0, 8).map((z) => (
              <li key={z.slug}>
                <Link href={`/tenerife/${z.slug}`} className="hover:text-white">{z.name}</Link>
              </li>
            ))}
            <li><Link href="/ofertas-tenerife" className="hover:text-white">Ver todas →</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-display text-sm font-bold text-white">Vengapass</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/como-funciona" className="hover:text-white">Cómo funciona</Link></li>
            <li><Link href="/que-hacer-en-tenerife" className="hover:text-white">Qué hacer en Tenerife</Link></li>
            <li><Link href="/blog" className="hover:text-white">Guías y blog</Link></li>
            <li><Link href="/para-negocios" className="hover:text-white">Para negocios</Link></li>
            <li><Link href="/registro-de-vendedor" className="hover:text-white">Registra tu negocio</Link></li>
            <li><Link href="/acceder" className="hover:text-white">Acceder</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vengapass.com · Todos los derechos reservados</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/condiciones-generales" className="hover:text-white">Condiciones generales</Link>
            <Link href="/aviso-legal" className="hover:text-white">Aviso legal y privacidad</Link>
            <Link href="/politica-de-cookies-ue" className="hover:text-white">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PreviewBanner() {
  if (process.env.VERCEL_ENV === "production" && process.env.NEXT_PUBLIC_DEMO !== "1") return null;
  return (
    <div className="bg-gradient-to-r from-brand-700 via-plum-600 to-magenta-500 px-4 py-1.5 text-center text-xs font-medium text-white">
      Vista previa del nuevo Vengapass · Las ofertas con etiqueta <b>DEMO</b> son de ejemplo ·{" "}
      <Link href="/acceder" className="underline underline-offset-2">Probar los paneles</Link>
    </div>
  );
}
