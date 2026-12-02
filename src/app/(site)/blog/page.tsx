import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui";
import { posts } from "@/lib/data/posts";
import { fmtDate } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Guías de Tenerife: qué hacer, dónde comer y consejos locales",
  description: "Guías escritas por locales: rutas, gastronomía, actividades y consejos para disfrutar Tenerife pagando menos.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const [first, ...rest] = posts;
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ href: "/", label: "Inicio" }, { label: "Guías" }]} />
      <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">Guías de Tenerife</h1>
      <p className="mt-3 max-w-2xl text-black/60">Consejos de gente de aquí para aprovechar la isla.</p>

      <Link href={`/blog/${first.slug}`} className="group mt-10 grid overflow-hidden rounded-[2rem] bg-mist md:grid-cols-2">
        <div className="relative aspect-[16/10] md:aspect-auto">
          <Image src={first.image} alt={first.title} fill priority sizes="50vw" className="object-cover" />
        </div>
        <div className="p-8 lg:p-12">
          <p className="text-xs font-bold uppercase tracking-wider text-magenta-500">{first.category}</p>
          <h2 className="mt-2 text-3xl font-extrabold group-hover:text-brand-600">{first.title}</h2>
          <p className="mt-3 text-black/60">{first.excerpt}</p>
          <p className="mt-6 text-xs text-black/45">{fmtDate(first.date)} · {first.readingMinutes} min</p>
        </div>
      </Link>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {rest.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
              <Image src={p.image} alt={p.title} fill sizes="33vw" className="object-cover transition group-hover:scale-105" />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-magenta-500">{p.category}</p>
            <h2 className="mt-1 text-lg font-bold group-hover:text-brand-600">{p.title}</h2>
            <p className="mt-1 text-sm text-black/55">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
