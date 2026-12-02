import { getUser } from "@/lib/auth";
import { customerVouchers } from "../data";
import { VoucherList } from "../vouchers";

export default async function MyVouchers() {
  const user = (await getUser())!;
  return (
    <>
      <p className="mb-6 text-sm text-black/55">Enseña el QR o el código el día del servicio. Para reservar, da solo el número de pedido.</p>
      <VoucherList seed={customerVouchers(user.id)} />
    </>
  );
}
