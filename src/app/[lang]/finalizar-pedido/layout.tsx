import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";

const TITLE = { es: "Finalizar pedido", en: "Checkout", fr: "Finaliser la commande", de: "Kasse", it: "Completa l'ordine", ru: "Оформление заказа" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]/finalizar-pedido">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: TITLE[lang], robots: { index: false, follow: false } };
}

export default function Layout({ children }: LayoutProps<"/[lang]/finalizar-pedido">) {
  return children;
}
