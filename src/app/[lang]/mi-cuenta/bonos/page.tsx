import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";
import { privateMeta } from "@/lib/i18n/private-meta";
import { getUser } from "@/lib/auth";
import { customerVouchers } from "../data";
import { VoucherList } from "../vouchers";

const T = {
  es: "Enseña el QR o el código el día del servicio. Para reservar, da solo el número de pedido.",
  en: "Show the QR or the code on the day. To book, give only the order number.",
  fr: "Le jour J, présentez le QR code ou le code du bon. Pour réserver, communiquez seulement le numéro de commande.",
  de: "Zeigen Sie am Tag der Leistung den QR-Code oder den Code vor. Nennen Sie bei der Reservierung nur die Bestellnummer.",
  it: "Il giorno del servizio mostra il QR o il codice del buono. Per prenotare, comunica solo il numero d'ordine.",
  ru: "Покажите QR-код или код в день услуги. При бронировании называйте только номер заказа.",
};

export async function generateMetadata({ params }: PageProps<"/[lang]/mi-cuenta/bonos">): Promise<Metadata> {
  return privateMeta("vouchers", (await params).lang as Lang, { robots: { index: false } });
}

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
