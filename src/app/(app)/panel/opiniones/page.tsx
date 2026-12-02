import Link from "next/link";
import { Star } from "lucide-react";
import { PageHead, Panel, Stat } from "@/components/dash";
import { list } from "@/lib/partners/store";
import { vendorContext } from "../data";

export const metadata = { title: "Opiniones" };
export const dynamic = "force-dynamic";

const Stars = ({ n, size = "size-4" }: { n: number; size?: string }) => (
  <span className="flex" aria-label={`${n} de 5 estrellas`}>
    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`${size} ${i <= Math.round(n) ? "fill-amber-400 text-amber-400" : "text-black/15"}`} />)}
  </span>
);

const isRecent = (iso: string) => Date.now() - Date.parse(iso) < 30 * 86_400_000;

/** Published customer reviews of the partner's business (moderated in Admin › Opiniones). */
export default async function MyReviews() {
  const { vendor } = await vendorContext("/panel/opiniones");
  const reviews = (await list("feedback")).filter((f) => f.vendorSlug === vendor.slug && f.status === "publicada");
  const avg = reviews.length ? Math.round((reviews.reduce((s, f) => s + f.rating, 0) / reviews.length) * 10) / 10 : 0;
  const dist = [5, 4, 3, 2, 1].map((r) => ({ r, n: reviews.filter((f) => f.rating === r).length }));
  const last30 = reviews.filter((f) => isRecent(f.createdAt)).length;
  return (
    <>
      <PageHead title="Opiniones de clientes" sub="Las opiniones publicadas sobre tu negocio. Aparecen en tu ficha pública y cuentan para tu valoración." />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Valoración media" value={reviews.length ? `${avg.toLocaleString("es-ES")} / 5` : "—"} tone="amber" hint={reviews.length ? `${reviews.length} opiniones` : "Todavía sin opiniones"} />
        <Stat label="Opiniones publicadas" value={String(reviews.length)} />
        <Stat label="Últimos 30 días" value={String(last30)} tone="green" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_2fr]">
        <Panel title="Resumen">
          <div className="flex items-center gap-3">
            <span className="font-display text-4xl font-extrabold">{reviews.length ? avg.toLocaleString("es-ES") : "—"}</span>
            <Stars n={avg} size="size-5" />
          </div>
          <ul className="mt-4 space-y-1.5" data-testid="rating-dist">
            {dist.map(({ r, n }) => (
              <li key={r} className="flex items-center gap-2 text-xs">
                <span className="w-8 text-right font-semibold">{r} ★</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-black/5">
                  <span className="block h-full rounded-full bg-amber-400" style={{ width: `${reviews.length ? (n / reviews.length) * 100 : 0}%` }} />
                </span>
                <span className="w-6 text-black/55">{n}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-black/50">
            Comparte con tus clientes el enlace para opinar: <Link href={`/feedback?negocio=${vendor.slug}`} className="font-semibold text-brand-700 hover:underline">/feedback?negocio={vendor.slug}</Link>
          </p>
        </Panel>
        <Panel title="Opiniones">
          {reviews.length ? (
            <ul className="divide-y divide-black/5">
              {reviews.map((f) => (
                <li key={f.id} className="py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Stars n={f.rating} />
                    <b className="text-sm">{f.name.split(" ")[0]}</b>
                    <span className="text-xs text-black/45">{new Date(f.createdAt).toLocaleDateString("es-ES")}{f.orderId ? ` · pedido ${f.orderId}` : ""}</span>
                  </div>
                  <p className="mt-1 text-sm">«{f.comment}»</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-black/55">Todavía no hay opiniones publicadas. Cuando un cliente deje una y la revisemos, aparecerá aquí.</p>
          )}
        </Panel>
      </div>
    </>
  );
}
