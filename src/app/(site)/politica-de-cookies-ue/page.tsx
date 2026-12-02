import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal-doc";

export const metadata: Metadata = { title: "Política de cookies (UE)", robots: { index: false, follow: true }, alternates: { canonical: "/politica-de-cookies-ue" } };

export default function Page() {
  return <LegalDoc file="politica-de-cookies-ue" />;
}
