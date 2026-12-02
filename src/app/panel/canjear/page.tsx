import { PageHead } from "@/components/dash";
import { fmtDate, getOfferById } from "@/lib/queries";
import { vendorContext } from "../data";
import { Redeemer, type RedeemVoucher } from "./redeemer";

export const metadata = { title: "Validar bonos" };

export default async function RedeemPage() {
  const { myVouchers } = await vendorContext("/panel/canjear", false);
  const list: RedeemVoucher[] = myVouchers.map((v) => ({
    code: v.code,
    holder: v.holder,
    orderId: v.orderId,
    status: v.status,
    offer: getOfferById(v.offerId)?.shortTitle ?? "",
    expires: fmtDate(v.expiresAt),
    redeemedAt: v.redeemedAt ? fmtDate(v.redeemedAt) : undefined,
  }));
  return (
    <>
      <PageHead title="Validar bonos" sub="Escanea el QR del cliente o escribe el código. Prueba con VP-TEID-E189." />
      <Redeemer vouchers={list} />
    </>
  );
}
