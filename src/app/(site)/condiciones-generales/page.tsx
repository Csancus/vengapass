import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";

export const metadata: Metadata = { title: "Condiciones generales de contratación", robots: { index: false, follow: true }, alternates: { canonical: "/condiciones-generales" } };

export default function Page() {
  return <LegalDoc file="condiciones-generales" />;
}
