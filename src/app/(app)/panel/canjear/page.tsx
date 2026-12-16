import { PageHead } from "@/components/dash";
import { fmtDate, getOfferById } from "@/lib/queries";
import { vendorContext } from "../data";
import { Redeemer, type RecentRedeem } from "./redeemer";

export const metadata = { title: "Validar bonos" };

export default async function RedeemPage({ searchParams }: PageProps<"/panel/canjear">) {
  const c = (await searchParams).c;
  const initialCode = typeof c === "string" && /^[A-Za-z0-9-]{4,20}$/.test(c) ? c : undefined;
  // Not logged in yet: the login page brings them back here with the code still in the link.
  const { myVouchers } = await vendorContext(initialCode ? `/panel/canjear?c=${encodeURIComponent(initialCode)}` : "/panel/canjear", false);
  // Only already-redeemed vouchers, without their codes: active codes never reach the browser.
  const recent: RecentRedeem[] = myVouchers
    .filter((v) => v.status === "canjeado" && v.redeemedAt)
    .sort((a, b) => b.redeemedAt!.localeCompare(a.redeemedAt!))
    .slice(0, 8)
    .map((v, i) => ({ key: `${i}-${v.redeemedAt}`, holder: v.holder, offer: getOfferById(v.offerId)?.shortTitle ?? "", redeemedAt: fmtDate(v.redeemedAt!) }));
  return (
    <>
      <PageHead title="Validar bonos" sub="Escanea el QR del cliente (también con la cámara del móvil) o escribe el código." />
      <Redeemer recent={recent} initialCode={initialCode} />
    </>
  );
}
