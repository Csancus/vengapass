import { PageHead } from "@/components/dash";
import { zones } from "@/lib/data/catalog";
import { list } from "@/lib/partners/store";
import { vendorContext } from "../data";
import { BusinessForm } from "./form";

export const metadata = { title: "Mi negocio" };
export const dynamic = "force-dynamic";

export default async function Business() {
  const { vendor } = await vendorContext("/panel/negocio");
  const contract = (await list("application")).find((a) => a.vendorSlug === vendor.slug)?.contract;
  return (
    <>
      <PageHead title="Mi negocio" sub="Estos datos aparecen en tu página pública y en cada oferta." />
      <BusinessForm vendor={vendor} zones={zones.map((z) => ({ value: z.slug, label: z.name }))} legal={contract && { name: contract.legalName, taxId: contract.taxId }} />
    </>
  );
}
