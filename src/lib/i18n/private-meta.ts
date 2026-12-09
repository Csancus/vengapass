import type { Metadata } from "next";
import type { Lang } from "./config";

/**
 * Title and meta description of the private, noindex pages (cart, checkout, account…). They are never
 * indexed, but browsers, shares and tabs still show them, so each page and language has its own.
 */
type Entry = { title: string; description: string };
type Key = "cart" | "checkout" | "confirmed" | "account" | "vouchers" | "orders" | "profile" | "applicationSent" | "completeRegistration";

export const PRIVATE_META: Record<Key, Record<Lang, Entry>> = {
  cart: {
    es: { title: "Tu carrito", description: "Revisa las ofertas de tu carrito antes de pagar: cantidades, precio final con IGIC y cupones de descuento de Vengapass." },
    en: { title: "Your cart", description: "Review the deals in your cart before paying: quantities, final price with IGIC and Vengapass discount codes." },
    fr: { title: "Votre panier", description: "Vérifiez les offres de votre panier avant de payer : quantités, prix final IGIC compris et codes de réduction Vengapass." },
    de: { title: "Ihr Warenkorb", description: "Prüfen Sie die Angebote in Ihrem Warenkorb vor dem Bezahlen: Menge, Endpreis inkl. IGIC und Vengapass-Rabattcodes." },
    it: { title: "Il tuo carrello", description: "Controlla le offerte nel carrello prima di pagare: quantità, prezzo finale con IGIC e codici sconto Vengapass." },
    ru: { title: "Ваша корзина", description: "Проверьте предложения в корзине перед оплатой: количество, итоговую цену с IGIC и промокоды Vengapass." },
  },
  checkout: {
    es: { title: "Finalizar pedido", description: "Finaliza tu pedido en Vengapass con pago seguro por Stripe y recibe al instante tu bono con código único y QR por email." },
    en: { title: "Checkout", description: "Complete your Vengapass order with secure Stripe payment and get your voucher with a unique code and QR by email instantly." },
    fr: { title: "Finaliser la commande", description: "Finalisez votre commande Vengapass avec un paiement sécurisé par Stripe et recevez aussitôt votre bon avec code unique et QR." },
    de: { title: "Kasse", description: "Schließen Sie Ihre Vengapass-Bestellung mit sicherer Stripe-Zahlung ab und erhalten Sie Ihren Gutschein mit Code und QR sofort." },
    it: { title: "Completa l'ordine", description: "Completa l'ordine su Vengapass con pagamento sicuro tramite Stripe e ricevi subito via email il buono con codice unico e QR." },
    ru: { title: "Оформление заказа", description: "Оформите заказ на Vengapass с безопасной оплатой через Stripe и сразу получите на e-mail купон с уникальным кодом и QR." },
  },
  confirmed: {
    es: { title: "Pedido confirmado", description: "Tu pedido de Vengapass está confirmado. Aquí tienes tus bonos con código y QR, listos para descargar en PDF o enseñar en el móvil." },
    en: { title: "Order confirmed", description: "Your Vengapass order is confirmed. Here are your vouchers with code and QR, ready to download as a PDF or show on your phone." },
    fr: { title: "Commande confirmée", description: "Votre commande Vengapass est confirmée. Voici vos bons avec code et QR, à télécharger en PDF ou à présenter sur votre téléphone." },
    de: { title: "Bestellung bestätigt", description: "Ihre Vengapass-Bestellung ist bestätigt. Hier sind Ihre Gutscheine mit Code und QR, als PDF oder zum Vorzeigen auf dem Handy." },
    it: { title: "Ordine confermato", description: "Il tuo ordine Vengapass è confermato. Ecco i buoni con codice e QR, da scaricare in PDF o mostrare sul telefono." },
    ru: { title: "Заказ подтверждён", description: "Ваш заказ на Vengapass подтверждён. Вот ваши купоны с кодом и QR: скачайте их в PDF или покажите на телефоне." },
  },
  account: {
    es: { title: "Mi cuenta", description: "Tu cuenta de Vengapass: bonos activos con QR, ahorro acumulado, historial de pedidos y datos de perfil en un solo sitio." },
    en: { title: "My account", description: "Your Vengapass account: active vouchers with QR, total savings, order history and profile details in one place." },
    fr: { title: "Mon compte", description: "Votre compte Vengapass : bons actifs avec QR, économies réalisées, historique des commandes et profil au même endroit." },
    de: { title: "Mein Konto", description: "Ihr Vengapass-Konto: aktive Gutscheine mit QR, Ihre Ersparnis, Bestellverlauf und Profildaten an einem Ort." },
    it: { title: "Il mio account", description: "Il tuo account Vengapass: buoni attivi con QR, risparmio totale, storico ordini e dati del profilo in un unico posto." },
    ru: { title: "Мой аккаунт", description: "Ваш аккаунт Vengapass: активные купоны с QR, сумма экономии, история заказов и данные профиля в одном месте." },
  },
  vouchers: {
    es: { title: "Mis bonos", description: "Todos tus bonos de Vengapass con su código y QR. Enséñalos el día del servicio y reserva solo con el número de pedido." },
    en: { title: "My vouchers", description: "All your Vengapass vouchers with their code and QR. Show them on the day and book using just your order number." },
    fr: { title: "Mes bons", description: "Tous vos bons Vengapass avec leur code et leur QR. Présentez-les le jour J ; pour réserver, votre numéro de commande suffit." },
    de: { title: "Meine Gutscheine", description: "Alle Ihre Vengapass-Gutscheine mit Code und QR. Am Tag der Leistung vorzeigen und nur mit der Bestellnummer reservieren." },
    it: { title: "I miei buoni", description: "Tutti i tuoi buoni Vengapass con codice e QR. Mostrali il giorno stesso: per prenotare ti basta il numero d'ordine." },
    ru: { title: "Мои купоны", description: "Все ваши купоны Vengapass с кодом и QR. Покажите их в день услуги, а для брони назовите только номер заказа." },
  },
  orders: {
    es: { title: "Mis pedidos", description: "Historial de tus pedidos en Vengapass con fecha, oferta, importe, estado y factura en PDF lista para descargar." },
    en: { title: "My orders", description: "Your Vengapass order history with date, deal, amount, status and a PDF invoice ready to download." },
    fr: { title: "Mes commandes", description: "L’historique de vos commandes Vengapass : date, offre, montant, statut et facture PDF à télécharger." },
    de: { title: "Meine Bestellungen", description: "Ihr Bestellverlauf bei Vengapass mit Datum, Angebot, Betrag, Status und Rechnung als PDF zum Herunterladen." },
    it: { title: "I miei ordini", description: "Lo storico dei tuoi ordini Vengapass con data, offerta, importo, stato e fattura in PDF da scaricare." },
    ru: { title: "Мои заказы", description: "История ваших заказов на Vengapass: дата, предложение, сумма, статус и счёт в PDF для скачивания." },
  },
  profile: {
    es: { title: "Mi perfil", description: "Actualiza tu nombre, tu ciudad y tus preferencias de email en Vengapass, y decide si quieres recibir ofertas de Tenerife." },
    en: { title: "My profile", description: "Update your name, city and email preferences on Vengapass, and choose whether you want to receive Tenerife deals." },
    fr: { title: "Mon profil", description: "Modifiez votre nom, votre ville et vos préférences d’e-mail sur Vengapass, et choisissez de recevoir ou non nos offres." },
    de: { title: "Mein Profil", description: "Ändern Sie Name, Wohnort und E-Mail-Einstellungen bei Vengapass und entscheiden Sie, ob Sie Angebote erhalten möchten." },
    it: { title: "Il mio profilo", description: "Aggiorna nome, città e preferenze email su Vengapass e scegli se ricevere le offerte di Tenerife." },
    ru: { title: "Мой профиль", description: "Измените имя, город и настройки рассылки на Vengapass и решите, хотите ли вы получать предложения с Тенерифе." },
  },
  applicationSent: {
    es: { title: "Solicitud enviada", description: "Hemos recibido la solicitud de alta de tu negocio en Vengapass. Te contestamos en 24–48 horas con los siguientes pasos." },
    en: { title: "Application sent", description: "We have received your application to list your business on Vengapass. We will reply within 24–48 hours with the next steps." },
    fr: { title: "Demande envoyée", description: "Nous avons bien reçu la demande d’inscription de votre établissement sur Vengapass. Nous vous répondons sous 24 à 48 heures." },
    de: { title: "Anfrage gesendet", description: "Wir haben Ihre Anfrage zur Aufnahme Ihres Betriebs bei Vengapass erhalten. Sie hören innerhalb von 24–48 Stunden von uns." },
    it: { title: "Richiesta inviata", description: "Abbiamo ricevuto la richiesta di iscrizione della tua attività su Vengapass. Ti rispondiamo entro 24–48 ore con i prossimi passi." },
    ru: { title: "Заявка отправлена", description: "Мы получили заявку на размещение вашего заведения в Vengapass и ответим в течение 24–48 часов, рассказав о следующих шагах." },
  },
  completeRegistration: {
    es: { title: "Finalizar registro", description: "Revisa y firma el contrato de colaboración con Vengapass para activar tu cuenta de negocio y publicar tus primeras ofertas." },
    en: { title: "Complete registration", description: "Review and sign your Vengapass partner agreement to activate your business account and publish your first deals." },
    fr: { title: "Finaliser l’inscription", description: "Relisez et signez le contrat de partenariat Vengapass pour activer votre compte professionnel et publier vos premières offres." },
    de: { title: "Registrierung abschließen", description: "Prüfen und unterzeichnen Sie den Partnervertrag mit Vengapass, um Ihr Konto zu aktivieren und erste Angebote einzustellen." },
    it: { title: "Completa la registrazione", description: "Rivedi e firma il contratto di collaborazione con Vengapass per attivare l'account della tua attività e pubblicare le prime offerte." },
    ru: { title: "Завершение регистрации", description: "Проверьте и подпишите договор о сотрудничестве с Vengapass, чтобы активировать аккаунт заведения и опубликовать предложения." },
  },
};

/** Title + description of a private page; robots defaults to noindex. */
export function privateMeta(key: Key, lang: Lang, extra?: Metadata): Metadata {
  const m = PRIVATE_META[key][lang];
  return { title: m.title, description: m.description, robots: { index: false, follow: false }, ...extra };
}
