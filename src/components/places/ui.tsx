import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, Faq, JsonLd, faqJsonLd } from "@/components/ui";
import { COMMON } from "@/lib/i18n/common";
import { pickLang, type Lang } from "@/lib/i18n/config";
import { getImage, type Faq as FaqItem } from "@/lib/places/data";
import { PT } from "@/lib/places/i18n";

/**
 * Photo from content/images/images.json through next/image (intrinsic width/height, responsive sizes,
 * lazy unless `preload`), with the localised alt text and, for CC BY / CC BY-SA photos, the credit line.
 * Renders nothing when the key is unknown or the file is not in public/ yet.
 */
export function PlaceImage({
  k,
  lang,
  fallbackAlt,
  sizes,
  preload,
  className,
  imgClassName,
}: {
  k: string | null | undefined;
  lang: Lang;
  fallbackAlt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const img = getImage(k);
  if (!img) return null;
  const alt = (img.alt && pickLang({ es: img.alt.es ?? "", ...img.alt }, lang)) || fallbackAlt;
  const credit = !!img.license && /^CC BY(-SA)?\b/i.test(img.license) && !!img.author;
  return (
    <figure className={className}>
      <Image
        src={img.file}
        alt={alt}
        width={img.w}
        height={img.h}
        sizes={sizes}
        {...(preload ? { preload: true } : { loading: "lazy" as const })}
        className={clsx("h-full w-full object-cover", imgClassName)}
      />
      {credit && (
        <figcaption className="mt-1.5 text-[11px] leading-snug text-black/45">
          {PT[lang].photo}:{" "}
          {img.source ? (
            <a href={img.source} target="_blank" rel="noopener nofollow" className="hover:text-brand-600 hover:underline">{img.author}</a>
          ) : (
            img.author
          )}{" "}
          ·{" "}
          {img.licenseUrl ? (
            <a href={img.licenseUrl} target="_blank" rel="noopener nofollow license" className="hover:text-brand-600 hover:underline">{img.license}</a>
          ) : (
            img.license
          )}
        </figcaption>
      )}
    </figure>
  );
}

/** Hero of the place / top-10 pages: breadcrumbs, the single H1, an optional lead and the cover photo (preloaded). */
export function PlaceHero({
  lang,
  crumbs,
  title,
  image,
  children,
}: {
  lang: Lang;
  crumbs: { href?: string; label: string }[];
  title: string;
  image?: string | null;
  children?: React.ReactNode;
}) {
  const hasImage = !!getImage(image);
  return (
    <section className="bg-grain">
      <div className={clsx("container-x grid items-center gap-8 py-10 lg:py-14", hasImage && "lg:grid-cols-[1.3fr_1fr]")}>
        <div>
          <Breadcrumbs items={crumbs} lang={lang} />
          <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
          {children}
        </div>
        {hasImage && (
          <PlaceImage
            k={image}
            lang={lang}
            fallbackAlt={title}
            sizes="(min-width: 1024px) 40vw, 100vw"
            preload
            className="[&_img]:aspect-[4/3] [&_img]:rounded-[2.5rem] [&_img]:shadow-lift"
          />
        )}
      </div>
    </section>
  );
}

export function FactsBox({ lang, facts }: { lang: Lang; facts?: { label: string; value: string }[] }) {
  if (!facts?.length) return null;
  return (
    <aside className="rounded-3xl bg-mist p-6 ring-1 ring-black/5">
      <p className="font-display text-sm font-bold uppercase tracking-wider text-black/45">{PT[lang].facts}</p>
      <dl className="mt-3 divide-y divide-black/5 text-sm">
        {facts.map((f) => (
          <div key={f.label} className="flex justify-between gap-4 py-2">
            <dt className="text-black/55">{f.label}</dt>
            <dd className="text-right font-semibold">{f.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export function PlaceFaq({ lang, items }: { lang: Lang; items?: FaqItem[] }) {
  if (!items?.length) return null;
  return (
    <section className="container-x max-w-3xl py-10">
      <h2 className="mb-6 text-2xl font-extrabold">{COMMON[lang].faq}</h2>
      <Faq items={items} />
      <JsonLd data={faqJsonLd(items)} />
    </section>
  );
}

/** Big call-to-action link (e.g. to the things-to-do page). */
export function CtaLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="btn-primary mt-6 px-6 py-3 text-base">
      {label} <ArrowRight className="size-4" />
    </Link>
  );
}

/** Cards of places (cover photo + keyword link), e.g. the municipalities of a region. */
export function PlaceCards({ lang, title, items }: { lang: Lang; title: string; items: { href: string; label: string; image?: string | null; sub?: string }[] }) {
  if (!items.length) return null;
  return (
    <section className="container-x py-10">
      <h2 className="mb-6 text-2xl font-extrabold">{title}</h2>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((it) => (
          <li key={it.href} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 transition hover:shadow-lift">
            {/* The photo sits outside the link: its credit line links to the photo source. */}
            <PlaceImage k={it.image} lang={lang} fallbackAlt={it.label} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" imgClassName="aspect-[3/2] bg-mist" className="[&_figcaption]:px-5" />
            <div className="p-5 pt-3">
              <Link href={it.href} className="block font-display text-lg font-bold hover:text-brand-700">{it.label}</Link>
              {it.sub && <p className="mt-1 line-clamp-3 text-sm text-black/60">{it.sub}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
