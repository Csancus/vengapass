import { PageHead, Panel } from "@/components/dash";
import { ContractView } from "@/components/contract-view";
import { list } from "@/lib/partners/store";
import { vendorContext } from "../data";

export const metadata = { title: "Contrato" };
export const dynamic = "force-dynamic";

export default async function MyContract() {
  const { vendor, user } = await vendorContext("/panel/contrato");
  const app = (await list("application")).find((a) => a.vendorSlug === vendor.slug || (a.email === user.email && a.contract));
  return (
    <>
      <PageHead title="Contrato de colaboración" sub="Tu copia del contrato firmado con Vengapass." />
      {app?.contract ? (
        <ContractView c={app.contract} />
      ) : (
        <Panel>
          <p className="text-sm text-black/60">
            No encontramos un contrato firmado online para {vendor.name}. Si lo firmaste en papel o antes del nuevo sistema, pídenos una copia en info@vengapass.com.
          </p>
        </Panel>
      )}
    </>
  );
}
