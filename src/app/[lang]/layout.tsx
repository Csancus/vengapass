import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { CartProvider } from "@/components/cart";
import { Footer, PreviewBanner } from "@/components/footer";
import { Header } from "@/components/header";
import { LangProvider } from "@/components/lang";
import { Toaster } from "@/components/toast";
import { WhatsAppButton } from "@/components/whatsapp";
import { ConsentBanner } from "@/components/consent";
import { LangSuggest } from "@/components/lang-suggest";
import { LANGS, OG_LOCALE, isLang, type Lang } from "@/lib/i18n/config";
import { SITE } from "@/lib/queries";
import { refreshCatalog } from "@/lib/data/catalog-db";
import { bricolage, inter } from "../fonts";
import "../globals.css";

// No dynamicParams=false here: it would also block new product/partner slugs below. Unknown langs 404 via isLang().
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

const META: Record<Lang, { title: string; description: string }> = {
  es: {
    title: "Vengapass · Bonos y descuentos en Tenerife",
    description:
      "Bonos de descuento en restaurantes, cócteles, spa, actividades y fiesta en Tenerife. Compra online, recibe tu código al instante y disfruta pagando menos.",
  },
  en: {
    title: "Vengapass · Tenerife deals and discount vouchers",
    description:
      "Discount vouchers for restaurants, cocktails, spas, activities and nightlife in Tenerife. Buy online, get your code instantly and pay less.",
  },
  fr: {
    title: "Vengapass · Bons plans et bons de réduction à Tenerife",
    description:
      "Bons de réduction pour restaurants, cocktails, spa, activités et soirées à Tenerife. Achetez en ligne, recevez votre code aussitôt et payez moins.",
  },
  de: {
    title: "Vengapass · Gutscheine und Rabatte auf Teneriffa",
    description:
      "Rabattgutscheine für Restaurants, Cocktails, Spa, Aktivitäten und Nachtleben auf Teneriffa. Online kaufen, Code sofort erhalten, weniger zahlen.",
  },
  it: {
    title: "Vengapass · Buoni e sconti a Tenerife",
    description:
      "Buoni sconto per ristoranti, cocktail, spa, attività e vita notturna a Tenerife. Compra online, ricevi subito il codice e paga meno.",
  },
  ru: {
    title: "Vengapass · Купоны и скидки на Тенерифе",
    description:
      "Купоны со скидкой в рестораны, коктейль-бары, спа, на экскурсии и вечеринки на Тенерифе. Покупайте онлайн, получайте код сразу и платите меньше.",
  },
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const m = META[isLang(lang) ? lang : "es"];
  return {
    metadataBase: new URL(SITE.url),
    title: { default: m.title, template: "%s | Vengapass" },
    description: m.description,
    openGraph: { siteName: "Vengapass", locale: OG_LOCALE[isLang(lang) ? lang : "es"], type: "website" },
    // Preview deployments must never be indexed.
    robots: process.env.SITE_INDEXABLE === "1" ? undefined : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#5d45ba" };

// Kept static (no cookies() here) so SEO pages are prerendered; the header reads
// the non-sensitive "vp_who" cookie on the client to show the account link.
export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  await refreshCatalog(); // database mode: keep the catalogue at most 60 s old
  return (
    <html lang={lang} className={`${inter.variable} ${bricolage.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <LangProvider lang={lang}>
          <CartProvider>
            <PreviewBanner lang={lang} />
            <LangSuggest />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer lang={lang} />
            <WhatsAppButton />
            <ConsentBanner />
            <Toaster />
          </CartProvider>
        </LangProvider>
      </body>
    </html>
  );
}
