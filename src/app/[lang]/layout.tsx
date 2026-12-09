import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { CartProvider } from "@/components/cart";
import { Footer, PreviewBanner } from "@/components/footer";
import { Header } from "@/components/header";
import { LangProvider } from "@/components/lang";
import { Toaster } from "@/components/toast";
import { WhatsAppButton } from "@/components/whatsapp";
import { ConsentBanner } from "@/components/consent";
import { LANGS, OG_LOCALE, isLang } from "@/lib/i18n/config";
import { SITE } from "@/lib/queries";
import { refreshCatalog } from "@/lib/data/catalog-db";
import { bricolage, inter } from "../fonts";
import "../globals.css";

// No dynamicParams=false here: it would also block new product/partner slugs below. Unknown langs 404 via isLang().
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

const META = {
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
