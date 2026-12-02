import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { CartProvider } from "@/components/cart";
import { Toaster } from "@/components/toast";
import { SITE } from "@/lib/queries";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Vengapass · Bonos y descuentos en Tenerife",
    template: "%s | Vengapass",
  },
  description:
    "Bonos de descuento en restaurantes, cócteles, spa, actividades y fiesta en Tenerife. Compra online, recibe tu código al instante y disfruta pagando menos.",
  openGraph: { siteName: "Vengapass", locale: "es_ES", type: "website" },
  // Preview deployments must never be indexed.
  robots: process.env.VERCEL_ENV === "production" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#5d45ba" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${bricolage.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <CartProvider>
          {children}
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
