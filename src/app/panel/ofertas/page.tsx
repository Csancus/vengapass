import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHead, Panel } from "@/components/dash";
import { discount } from "@/lib/queries";
import { vendorContext } from "../data";
import { OffersTable } from "./table";

export const metadata = { title: "Mis ofertas" };

export default async function MyOffers() {
  const { myOffers } = await vendorContext("/panel/ofertas");
  const rows = myOffers.map((o) => ({ id: o.id, slug: o.slug, title: o.shortTitle, image: o.images[0], price: o.price, original: o.originalPrice, discount: discount(o), sold: o.sold, status: o.status }));
  return (
    <>
      <PageHead title="Mis ofertas" sub="Crea, pausa o edita tus ofertas. Los cambios en precio pasan por revisión." action={<Link href="/panel/ofertas/nueva" className="btn-primary"><Plus className="size-4" /> Nueva oferta</Link>} />
      <Panel>
        <OffersTable rows={rows} />
      </Panel>
    </>
  );
}
