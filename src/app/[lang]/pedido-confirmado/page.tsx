"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle2, Loader2, Mail, XCircle } from "lucide-react";
import { PURCHASES_KEY, readPurchases, useCart, type PurchasedVoucher } from "@/components/cart";
import { useLang } from "@/components/lang";
import { VoucherCard } from "@/components/voucher-card";
import { orderConfirmation } from "@/app/actions/checkout";

const T = {
  es: {
    thanks: "¡Gracias por tu compra!", order: "Pedido", sent: (n: number) => (n > 1 ? "Hemos enviado tus bonos a" : "Hemos enviado tu bono a"),
    next: "Siguiente paso", nextText: "Reserva con el negocio dando tu número de pedido. El día del servicio, enseña el código o el QR. No compartas el código antes.",
    mine: "Ver mis bonos", keep: "Seguir explorando",
    waiting: "Confirmando el pago…", waitingText: "Esto tarda unos segundos. No cierres esta página.",
    failed: "El pago no se ha completado", failedText: "No se ha hecho ningún cargo. Puedes volver a intentarlo desde el carrito.", cart: "Volver al carrito",
  },
  en: {
    thanks: "Thank you for your purchase!", order: "Order", sent: (n: number) => (n > 1 ? "We have sent your vouchers to" : "We have sent your voucher to"),
    next: "Next step", nextText: "Book with the business by giving your order number. On the day, show the code or the QR. Do not share the code beforehand.",
    mine: "See my vouchers", keep: "Keep exploring",
    waiting: "Confirming your payment…", waitingText: "This takes a few seconds. Please keep this page open.",
    failed: "The payment was not completed", failedText: "You have not been charged. You can try again from your cart.", cart: "Back to cart",
  },
  fr: {
    thanks: "Merci pour votre achat !", order: "Commande", sent: (n: number) => (n > 1 ? "Nous avons envoyé vos bons à" : "Nous avons envoyé votre bon à"),
    next: "Prochaine étape", nextText: "Réservez auprès de l’établissement en indiquant votre numéro de commande. Le jour J, présentez le code ou le QR. Ne communiquez pas le code avant.",
    mine: "Voir mes bons", keep: "Continuer à explorer",
    waiting: "Paiement en cours de confirmation…", waitingText: "Cela ne prend que quelques secondes. Ne fermez pas cette page.",
    failed: "Le paiement n’a pas abouti", failedText: "Aucun montant n’a été débité. Vous pouvez réessayer depuis votre panier.", cart: "Retour au panier",
  },
  de: {
    thanks: "Vielen Dank für Ihren Einkauf!", order: "Bestellung", sent: (n: number) => (n > 1 ? "Wir haben Ihre Gutscheine gesendet an" : "Wir haben Ihren Gutschein gesendet an"),
    next: "Nächster Schritt", nextText: "Reservieren Sie beim Anbieter unter Angabe Ihrer Bestellnummer. Zeigen Sie am Tag selbst den Code oder den QR-Code vor. Geben Sie den Code vorher nicht weiter.",
    mine: "Meine Gutscheine", keep: "Weiter stöbern",
    waiting: "Zahlung wird bestätigt…", waitingText: "Das dauert nur ein paar Sekunden. Bitte schließen Sie diese Seite nicht.",
    failed: "Die Zahlung wurde nicht abgeschlossen", failedText: "Es wurde nichts abgebucht. Sie können es über Ihren Warenkorb erneut versuchen.", cart: "Zurück zum Warenkorb",
  },
  it: {
    thanks: "Grazie per il tuo acquisto!", order: "Ordine", sent: (n: number) => (n > 1 ? "Abbiamo inviato i tuoi buoni a" : "Abbiamo inviato il tuo buono a"),
    next: "Prossimo passo", nextText: "Prenota con il locale indicando il numero d'ordine. Il giorno del servizio mostra il codice o il QR. Non comunicare il codice prima.",
    mine: "Vedi i miei buoni", keep: "Continua a esplorare",
    waiting: "Stiamo confermando il pagamento…", waitingText: "Ci vuole qualche secondo. Non chiudere questa pagina.",
    failed: "Il pagamento non è andato a buon fine", failedText: "Non ti è stato addebitato nulla. Puoi riprovare dal carrello.", cart: "Torna al carrello",
  },
  ru: {
    thanks: "Спасибо за покупку!", order: "Заказ", sent: (n: number) => (n > 1 ? "Мы отправили ваши купоны на" : "Мы отправили ваш купон на"),
    next: "Что дальше", nextText: "Забронируйте визит в заведении, назвав номер заказа. В день визита покажите код или QR. Не сообщайте код заранее.",
    mine: "Мои купоны", keep: "Смотреть дальше",
    waiting: "Подтверждаем оплату…", waitingText: "Это займёт несколько секунд. Не закрывайте страницу.",
    failed: "Оплата не завершена", failedText: "Деньги не списаны. Вы можете попробовать снова из корзины.", cart: "Вернуться в корзину",
  },
};

type State = { status: string; email: string; list: PurchasedVoucher[] };

function Confirmation() {
  const sp = useSearchParams();
  const id = sp.get("pedido");
  const key = sp.get("k") ?? "";
  const { lang, href } = useLang();
  const { clear } = useCart();
  const t = T[lang];
  const [st, setSt] = useState<State | null>(null);

  useEffect(() => {
    let alive = true;
    let tries = 0;
    const local = readPurchases().filter((p) => p.orderId === id);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage read after mount
    if (local.length) setSt({ status: "pagado", email: local[0].email, list: local });
    if (!id || !key) {
      if (!local.length) setSt({ status: "pagado", email: "", list: [] });
      return;
    }
    const load = async () => {
      const r = await orderConfirmation(id, key, lang).catch(() => null);
      if (!alive) return;
      if (!r) {
        if (!local.length) setSt({ status: "pagado", email: "", list: [] });
        return;
      }
      if (r.status === "pagado") {
        const list: PurchasedVoucher[] = r.vouchers.map((v) => ({ ...v, email: r.email }));
        // Keep a copy in this browser so "Mis bonos" shows them for guest buyers too.
        localStorage.setItem(PURCHASES_KEY, JSON.stringify([...list, ...readPurchases().filter((p) => p.orderId !== id)]));
        clear();
        setSt({ status: "pagado", email: r.email, list });
      } else if (r.status === "pendiente" && tries++ < 30) {
        setSt({ status: "pendiente", email: r.email, list: [] });
        setTimeout(load, 2000);
      } else setSt({ status: r.status === "pendiente" ? "pendiente" : "fallido", email: r.email, list: [] });
    };
    void load();
    return () => {
      alive = false;
    };
  }, [id, key, lang, clear]);

  if (!st) return <div className="container-x py-20" />;
  if (st.status === "pendiente")
    return (
      <div className="container-x max-w-xl py-24 text-center">
        <Loader2 className="mx-auto size-12 animate-spin text-brand-600" />
        <h1 className="mt-4 text-3xl font-extrabold">{t.waiting}</h1>
        <p className="mt-2 text-black/60">{t.waitingText}</p>
      </div>
    );
  if (st.status === "fallido")
    return (
      <div className="container-x max-w-xl py-24 text-center">
        <XCircle className="mx-auto size-16 text-red-500" />
        <h1 className="mt-4 text-3xl font-extrabold">{t.failed}</h1>
        <p className="mt-2 text-black/60">{t.failedText}</p>
        <Link href={href("/carrito")} className="btn-primary mt-6">{t.cart}</Link>
      </div>
    );
  const list = st.list;
  return (
    <div className="container-x max-w-3xl py-12">
      <div className="text-center">
        <CheckCircle2 className="mx-auto size-16 text-emerald-500" />
        <h1 className="mt-4 text-4xl font-extrabold">{t.thanks}</h1>
        <p className="mt-2 text-black/60">{t.order} <b>{id}</b>. {t.sent(list.length)} <b>{st.email || list[0]?.email}</b>.</p>
      </div>
      <div className="mt-10 space-y-4">
        {list.map((v) => (
          <VoucherCard key={v.code} v={v} />
        ))}
      </div>
      <div className="mt-10 rounded-3xl bg-mist p-6 text-sm text-black/65">
        <p className="flex items-center gap-2 font-bold text-ink"><Mail className="size-4" /> {t.next}</p>
        <p className="mt-2">{t.nextText}</p>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={href("/mi-cuenta/bonos")} className="btn-primary">{t.mine}</Link>
        <Link href={href("/tienda")} className="btn-ghost">{t.keep}</Link>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="container-x py-20" />}>
      <Confirmation />
    </Suspense>
  );
}
