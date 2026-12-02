import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";

export const metadata: Metadata = { title: "Aviso legal y política de privacidad", robots: { index: false, follow: true }, alternates: { canonical: "/aviso-legal" } };

export default function Page() {
  return <LegalDoc file="aviso-legal" />;
}
