import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";

const TITLE = { es: "Pedido confirmado", en: "Order confirmed" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]/pedido-confirmado">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: TITLE[lang], robots: { index: false, follow: false } };
}

export default function Layout({ children }: LayoutProps<"/[lang]/pedido-confirmado">) {
  return children;
}
