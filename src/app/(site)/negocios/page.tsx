import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, DemoBadge, Stars } from "@/components/ui";
import { vendors } from "@/lib/data/catalog";
import { getCategory, getZone, live } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Negocios colaboradores en Tenerife",
  description: "Restaurantes, spas, bares y empresas de actividades de Tenerife que ofrecen bonos con descuento en Vengapass.",
  alternates: { canonical: "/negocios" },
};

export default function VendorsIndex() {
  const active = vendors.filter((v) => v.status === "activo");
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ href: "/", label: "Inicio" }, { label: "Negocios" }]} />
      <h1 className="mt-4 text-4xl font-extrabold">Negocios colaboradores</h1>
      <p className="mt-3 max-w-2xl text-black/60">Empresas locales de Tenerife que publican sus ofertas en Vengapass.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {active.map((v) => {
          const n = live().filter((o) => o.vendor === v.slug).length;
          return (
            <Link key={v.slug} href={`/vendors/${v.slug}`} className="card flex items-center gap-4 p-5 transition hover:shadow-lift">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 font-display text-lg font-extrabold text-white">
                {v.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-display font-bold">{v.name} {v.demo && <DemoBadge />}</span>
                <span className="block text-xs text-black/50">{getCategory(v.category)?.name} · {getZone(v.zone)?.name}</span>
                <span className="mt-1 flex items-center gap-3 text-xs"><Stars value={v.rating} reviews={v.reviews} /> <span className="text-black/50">{n} ofertas</span></span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
