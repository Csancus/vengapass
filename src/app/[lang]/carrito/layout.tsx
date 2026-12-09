import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";
import { privateMeta } from "@/lib/i18n/private-meta";

export async function generateMetadata({ params }: LayoutProps<"/[lang]/carrito">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return privateMeta("cart", lang);
}

export default function Layout({ children }: LayoutProps<"/[lang]/carrito">) {
  return children;
}
