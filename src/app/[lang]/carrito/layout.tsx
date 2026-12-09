import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";

const TITLE = { es: "Carrito", en: "Cart", fr: "Panier", de: "Warenkorb", it: "Carrello", ru: "Корзина" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]/carrito">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: TITLE[lang], robots: { index: false, follow: false } };
}

export default function Layout({ children }: LayoutProps<"/[lang]/carrito">) {
  return children;
}
