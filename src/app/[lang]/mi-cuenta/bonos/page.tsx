import { getUser } from "@/lib/auth";
import type { Lang } from "@/lib/i18n/config";
import { customerVouchers } from "../data";
import { VoucherList } from "../vouchers";

const T = {
  es: "Enseña el QR o el código el día del servicio. Para reservar, da solo el número de pedido.",
  en: "Show the QR or the code on the day. To book, give only the order number.",
  fr: "Présentez le QR code ou le code le jour de la prestation. Pour réserver, donnez uniquement le numéro de commande.",
  de: "Zeigen Sie am Tag der Leistung den QR-Code oder den Code vor. Nennen Sie bei der Reservierung nur die Bestellnummer.",
  it: "Mostra il QR o il codice il giorno del servizio. Per prenotare, comunica solo l'ID ordine.",
  ru: "Покажите QR-код или код в день услуги. При бронировании называйте только номер заказа.",
};

export default async function MyVouchers({ params }: PageProps<"/[lang]/mi-cuenta/bonos">) {
  const lang = (await params).lang as Lang;
  const user = (await getUser())!;
  return (
    <>
      <p className="mb-6 text-sm text-black/55">{T[lang]}</p>
      <VoucherList seed={await customerVouchers(user, lang)} />
    </>
  );
}
