import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";
import { clsx } from "clsx";
import type { Lang } from "@/lib/i18n/config";
import { COMMON } from "@/lib/i18n/common";

export function Logo({ className, white }: { className?: string; white?: boolean }) {
  return (
    <Image
      src={white ? "/logo-white.svg" : "/logo.svg"}
      alt="Vengapass"
      width={769}
      height={222}
      priority
      unoptimized
      className={clsx("h-9 w-auto", className)}
    />
  );
}

export function Stars({ value, reviews, className, lang = "es" }: { value: number; reviews?: number; className?: string; lang?: Lang }) {
  if (!value || !reviews) return <span className={clsx("text-xs text-black/40", className)}>{COMMON[lang].isNew}</span>;
  return (
    <span className={clsx("inline-flex items-center gap-1 text-xs font-semibold", className)}>
      <Star className="size-3.5 fill-amber-400 text-amber-400" />
      {value.toFixed(1)}
      {reviews !== undefined && <span className="font-normal text-black/45">({reviews})</span>}
    </span>
  );
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vengapass.com";

/**
 * Visible breadcrumb trail (Home › … › current page) plus the matching BreadcrumbList JSON-LD (same items,
 * absolute URLs in the page language). The last item is the current page: never linked, aria-current="page".
 * Not used on home, cart, checkout, login or account pages.
 */
export function Breadcrumbs({ items, lang = "es", className }: { items: { href?: string; label: string }[]; lang?: Lang; className?: string }) {
  const last = items.length - 1;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href && i < last ? { item: it.href.startsWith("http") ? it.href : `${SITE_URL}${it.href === "/" ? "" : it.href}` } : {}),
    })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <nav aria-label={COMMON[lang].breadcrumb} className={clsx("text-xs text-black/50", className)}>
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((it, i) => (
            <li key={i} className="inline-flex items-center gap-1">
              {i > 0 && <ChevronRight className="size-3" aria-hidden />}
              {it.href && i < last ? (
                <Link href={it.href} className="hover:text-brand-600">
                  {it.label}
                </Link>
              ) : (
                <span aria-current={i === last ? "page" : undefined} className="text-black/70">{it.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** JSON-LD script. "<" is escaped so user text (vendor descriptions, titles) can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function SectionTitle({ eyebrow, title, sub, center }: { eyebrow?: string; title: React.ReactNode; sub?: string; center?: boolean }) {
  return (
    <div className={clsx("mb-8 max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-magenta-500">{eyebrow}</p>}
      <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-black/60">{sub}</p>}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-black/5 overflow-hidden rounded-3xl bg-white ring-1 ring-black/5">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
            {f.q}
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-black/65">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function DemoBadge({ className }: { className?: string }) {
  return <span className={clsx("chip bg-amber-100 px-2 py-0.5 text-[10px] uppercase tracking-wider text-amber-800", className)}>Demo</span>;
}

export function Empty({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-black/15 p-10 text-center">
      <p className="font-display text-lg font-bold">{title}</p>
      {children && <div className="mt-2 text-sm text-black/55">{children}</div>}
    </div>
  );
}
