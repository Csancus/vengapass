import { PageHead } from "@/components/dash";
import { fmtDate, getOfferById } from "@/lib/queries";
import { vendorContext } from "../data";
import { Redeemer, type RecentRedeem } from "./redeemer";

export const metadata = { title: "Validar bonos" };

export default async function RedeemPage() {
  const { myVouchers } = await vendorContext("/panel/canjear", false);
  // Only already-redeemed vouchers, without their codes: active codes never reach the browser.
  const recent: RecentRedeem[] = myVouchers
    .filter((v) => v.status === "canjeado" && v.redeemedAt)
    .sort((a, b) => b.redeemedAt!.localeCompare(a.redeemedAt!))
    .slice(0, 8)
    .map((v, i) => ({ key: `${i}-${v.redeemedAt}`, holder: v.holder, offer: getOfferById(v.offerId)?.shortTitle ?? "", redeemedAt: fmtDate(v.redeemedAt!) }));
  return (
    <>
      <PageHead title="Validar bonos" sub="Escanea el QR del cliente o escribe el código. Prueba con VP-TEID-E189." />
      <Redeemer recent={recent} />
    </>
  );
}
