import Image from "next/image";
import { unoptimizedSrc } from "@/lib/format";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Offer } from "@/lib/types";
import { discount, eur, getVendor, getZone } from "@/lib/queries";
import type { Lang } from "@/lib/i18n/config";
import { COMMON } from "@/lib/i18n/common";
import { locOffer } from "@/lib/i18n/localize";
import { lp } from "@/lib/i18n/paths";
import { FavoriteButton } from "./favorites";
import { AddToCartButton } from "./add-to-cart";
import { DemoBadge, Stars } from "./ui";

export function OfferCard({ offer: raw, priority, lang = "es" }: { offer: Offer; priority?: boolean; lang?: Lang }) {
  const offer = locOffer(raw, lang);
  const t = COMMON[lang];
  const url = lp(lang, `/producto/${offer.slug}`);
  const vendor = getVendor(offer.vendor, lang);
  const zone = getZone(offer.zones[0], lang);
  const d = discount(offer);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lift">
      <Link href={url} className="relative block aspect-[4/3] overflow-hidden bg-mist">
        <Image
          src={offer.images[0]}
          unoptimized={unoptimizedSrc(offer.images[0])}
          alt={offer.shortTitle}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3 pr-14">
          <span className="chip bg-magenta-500 text-white shadow-lg">-{d}%</span>
          {offer.demo && <DemoBadge />}
        </div>
        {offer.sold > 50 && (
          <span className="chip absolute bottom-3 left-3 bg-white/90 text-ink backdrop-blur">🔥 {t.sold(offer.sold)}</span>
        )}
      </Link>
      <FavoriteButton id={offer.id} className="absolute right-3 top-3 z-10" />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-black/50">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="size-3.5 shrink-0" />
            {zone?.name}
          </span>
          <Stars value={offer.rating} reviews={offer.reviews} lang={lang} />
        </div>
        <h3 className="line-clamp-2 font-display text-[1.02rem] font-bold leading-snug">
          <Link href={url} className="after:absolute after:inset-0 after:content-['']">
            {offer.shortTitle}
          </Link>
        </h3>
        {vendor && <p className="mt-1 truncate text-xs text-black/55">{vendor.name}</p>}
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <span className="block text-xs text-black/40 line-through">{eur(offer.originalPrice, lang)}</span>
            <span className="font-display text-2xl font-extrabold text-brand-700">{eur(offer.price, lang)}</span>
          </div>
          <div className="relative z-10">
            <AddToCartButton offer={offer} vendorName={vendor?.name ?? ""} compact />
          </div>
        </div>
      </div>
    </article>
  );
}

export function OfferGrid({ offers, priorityFirst, lang = "es" }: { offers: Offer[]; priorityFirst?: boolean; lang?: Lang }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {offers.map((o, i) => (
        <OfferCard key={o.id} offer={o} priority={priorityFirst && i < 4} lang={lang} />
      ))}
    </div>
  );
}
