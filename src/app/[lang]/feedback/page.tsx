import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/paths";
import { allVendors, getOfferById, getVendor } from "@/lib/queries";
import { checkReviewLink } from "@/lib/review-link";
import { reviewsAvailable } from "@/lib/reviews";
import { FeedbackForm } from "./form";
import { VoucherReviewForm } from "./review-form";

export const dynamic = "force-dynamic";

const T = {
  es: { title: "Opina sobre tu experiencia", desc: "Cuéntanos qué tal fue tu experiencia con un bono de Vengapass. Tu opinión ayuda a otros viajeros y a los negocios de Tenerife.", h1: "¿Qué tal fue?", p: "Tu opinión ayuda a otros viajeros y a los negocios a mejorar. La revisamos antes de publicarla." },
  en: { title: "Rate your experience", desc: "Tell us how your Vengapass voucher experience went. Your review helps other travellers and local businesses in Tenerife.", h1: "How was it?", p: "Your review helps other travellers and helps businesses improve. We check it before publishing." },
  fr: { title: "Donnez votre avis", desc: "Racontez-nous comment s’est passée votre expérience avec un bon Vengapass. Votre avis guide les voyageurs et aide les établissements de Tenerife.", h1: "Alors, c’était comment ?", p: "Votre avis guide les autres voyageurs et aide les établissements à progresser. Nous le relisons avant de le publier." },
  de: { title: "Bewerte dein Erlebnis", desc: "Erzähl uns, wie dein Erlebnis mit einem Vengapass-Gutschein war. Deine Bewertung hilft Reisenden und Betrieben auf Teneriffa.", h1: "Wie war es?", p: "Deine Bewertung hilft anderen Reisenden – und den Anbietern, noch besser zu werden. Wir prüfen sie vor der Veröffentlichung." },
  it: { title: "Valuta la tua esperienza", desc: "Raccontaci com'è andata la tua esperienza con un buono Vengapass. La tua opinione aiuta altri viaggiatori e i locali di Tenerife.", h1: "Com'è andata?", p: "La tua opinione è utile agli altri viaggiatori e aiuta i locali a migliorare. La leggiamo prima di pubblicarla." },
  ru: { title: "Оцените свои впечатления", desc: "Расскажите, как прошло ваше посещение по купону Vengapass. Ваш отзыв поможет другим путешественникам и заведениям Тенерифе.", h1: "Как всё прошло?", p: "Ваш отзыв поможет другим путешественникам, а заведениям — стать лучше. Мы проверяем отзывы перед публикацией." },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/feedback">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, description: T[lang].desc, alternates: alternates(lang, "/feedback"), robots: { index: false } };
}

export default async function FeedbackPage({ params, searchParams }: PageProps<"/[lang]/feedback">) {
  const lang = (await params).lang as Lang;
  const sp = (await searchParams) as { negocio?: string; pedido?: string; bono?: string; e?: string; t?: string; r?: string };
  const t = T[lang];
  // Signed link from the review-request email: rate one redeemed voucher (no name / email / business to fill in).
  if (sp.bono) {
    const code = String(sp.bono).trim().toUpperCase().slice(0, 40);
    const exp = Number(sp.e);
    const token = String(sp.t ?? "").slice(0, 64);
    const link = await checkReviewLink(code, exp, token);
    const state = link.state === "ok" && !(await reviewsAvailable()) ? "unavailable" : link.state;
    const offer = link.offer && getOfferById(link.offer.id, lang);
    const vendor = offer && getVendor(offer.vendor, lang);
    return (
      <section className="container-x max-w-2xl py-12">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{t.h1}</h1>
        {offer && <p className="mt-2 text-black/60" data-testid="review-offer">{offer.shortTitle}{vendor ? ` · ${vendor.name}` : ""}</p>}
        {/* Always the same component: after submitting, the page re-renders as "reviewed" but the thanks stay. */}
        <VoucherReviewForm code={code} exp={exp} token={token} initial={Number(sp.r) || undefined} linkState={state === "ok" && !offer ? "invalid" : state} />
      </section>
    );
  }
  const vendors = allVendors(lang).filter((v) => v.status === "activo").map((v) => ({ slug: v.slug, name: v.name })).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <section className="container-x max-w-2xl py-12">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{t.h1}</h1>
      <p className="mt-2 text-black/60">{t.p}</p>
      <FeedbackForm vendors={vendors} vendor={sp.negocio} orderId={sp.pedido} />
    </section>
  );
}
