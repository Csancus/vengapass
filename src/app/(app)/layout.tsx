import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/components/cart";
import { Toaster } from "@/components/toast";
import { SITE } from "@/lib/queries";
import { bricolage, inter } from "../fonts";
import "../globals.css";

// Root layout for the dashboards (admin, partner panel) and ad landings. Spanish only.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Vengapass", template: "%s | Vengapass" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#5d45ba" };

export default function AppLayout({ children }: { children: React.ReactNode }) {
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
