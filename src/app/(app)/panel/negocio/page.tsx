import { PageHead } from "@/components/dash";
import { zones } from "@/lib/data/catalog";
import { vendorContext } from "../data";
import { BusinessForm } from "./form";

export const metadata = { title: "Mi negocio" };

export default async function Business() {
  const { vendor } = await vendorContext("/panel/negocio");
  return (
    <>
      <PageHead title="Mi negocio" sub="Estos datos aparecen en tu página pública y en cada oferta." />
      <BusinessForm vendor={vendor} zones={zones.map((z) => ({ value: z.slug, label: z.name }))} />
    </>
  );
}
