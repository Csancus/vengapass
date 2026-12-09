import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { COMMON } from "@/lib/i18n/common";
import { CalendarCheck, CreditCard, Gift, Layers, Mail, QrCode, Search, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Breadcrumbs, Faq, JsonLd, SectionTitle, faqJsonLd } from "@/components/ui";
import type { Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";

const T = {
  es: {
    title: "Cómo funciona Vengapass: compra, recibe y disfruta",
    description: "Elige una oferta, paga seguro con Stripe y recibe tu bono con código único y QR al instante. Así funciona Vengapass.",
    eyebrow: "Fácil, rápido y sin complicaciones",
    h1: "Cómo funciona Vengapass",
    lead: "Así funciona: tres pasos entre tú y un plan más barato en Tenerife.",
    steps: [
      { t: "Explora y descubre", d: "Navega por las ofertas y filtra por categoría, zona o tipo de experiencia." },
      { t: "Compra segura", d: "Pago 100 % seguro procesado por Stripe. Recibes tu código y la factura al instante." },
      { t: "Disfruta y ahorra", d: "Presenta tu código en el comercio y disfruta de tu experiencia con descuento." },
    ],
    advantages: "Ventajas",
    benefits: "Beneficios para ti",
    perks: [
      { t: "Ahorra más", d: "Descuentos exclusivos en experiencias y restaurantes locales." },
      { t: "Gran variedad", d: "Gastronomía, actividades, bienestar, ocio y mucho más." },
      { t: "Fácil y rápido", d: "Compra online en segundos y recibe tu código al instante." },
      { t: "Sin complicaciones", d: "Códigos únicos, válidos y fáciles de usar." },
      { t: "Perfecto para regalar", d: "Bono de regalo sin precio, listo para imprimir o reenviar." },
      { t: "Seguro y confiable", d: "Pagos 100 % seguros con Stripe y negocios verificados." },
    ],
    doubts: "Dudas",
    faqTitle: "Preguntas frecuentes",
    seeDeals: "Ver ofertas",
    writeUs: "Escríbenos",
    faq: [
      { q: "¿Cómo recibo mi cupón?", a: "Una vez completada la compra, recibirás tu código único en el email que nos indicaste al instante. También aparece en tu cuenta, en «Mis bonos»." },
      { q: "¿Dónde y cómo uso mi cupón?", a: "Presenta tu código en el comercio al momento de pagar o al reservar. El personal lo valida en su panel y aplica tu descuento." },
      { q: "¿Cuánto tiempo es válido mi cupón?", a: "La validez de cada cupón se especifica en la oferta. En general, son válidos por 90 días desde la fecha de compra." },
      { q: "¿Puedo regalar un cupón?", a: "¡Claro! Al pagar marca «Es un regalo» y escribe el nombre de la persona. Te enviamos un bono sin precio, listo para entregar." },
      { q: "¿Qué pasa si el negocio cierra?", a: "Si el negocio cesa su actividad o no presta el servicio, te devolvemos el importe como saldo en Vengapass, válido 12 meses." },
      { q: "¿Tengo que reservar?", a: "Si la oferta lo indica, sí. Al reservar da tu número de pedido; el código del bono solo se enseña el día del servicio." },
    ],
  },
  en: {
    title: "How Vengapass works: buy, receive and enjoy",
    description: "Pick a deal, pay securely with Stripe and get your voucher with a unique code and QR instantly. This is how Vengapass works.",
    eyebrow: "Easy, quick and hassle-free",
    h1: "How Vengapass works",
    lead: "How it works: three steps between you and a cheaper plan in Tenerife.",
    steps: [
      { t: "Browse and discover", d: "Look through the deals and filter by category, area or type of experience." },
      { t: "Secure checkout", d: "100% secure payment processed by Stripe. You get your code and invoice instantly." },
      { t: "Enjoy and save", d: "Show your code at the business and enjoy your experience at a discount." },
    ],
    advantages: "Benefits",
    benefits: "What you get",
    perks: [
      { t: "Save more", d: "Exclusive discounts on local experiences and restaurants." },
      { t: "Plenty of choice", d: "Food, activities, wellness, nightlife and more." },
      { t: "Quick and easy", d: "Buy online in seconds and get your code instantly." },
      { t: "No hassle", d: "Unique codes that are valid and simple to use." },
      { t: "Great for gifts", d: "A gift voucher without a price, ready to print or forward." },
      { t: "Safe and reliable", d: "100% secure payments with Stripe and verified businesses." },
    ],
    doubts: "Questions",
    faqTitle: "Frequently asked questions",
    seeDeals: "See deals",
    writeUs: "Email us",
    faq: [
      { q: "How do I get my voucher?", a: "Once your purchase is complete, your unique code is emailed to the address you gave us, instantly. It also appears in your account under “My vouchers”." },
      { q: "Where and how do I use my voucher?", a: "Show your code at the business when you pay or book. Staff validate it in their dashboard and apply your discount." },
      { q: "How long is my voucher valid?", a: "Each voucher’s validity is stated on the deal. Usually it is 90 days from the purchase date." },
      { q: "Can I give a voucher as a gift?", a: "Of course. At checkout tick “This is a gift” and enter the person’s name. We send you a voucher without a price, ready to hand over." },
      { q: "What happens if the business closes?", a: "If the business stops trading or does not provide the service, we refund the amount as Vengapass credit, valid for 12 months." },
      { q: "Do I need to book?", a: "If the deal says so, yes. When booking, give your order number; the voucher code is only shown on the day of the service." },
    ],
  },
  fr: {
    title: "Comment fonctionne Vengapass : achetez, recevez, profitez",
    description: "Choisissez une offre, payez en toute sécurité avec Stripe et recevez aussitôt votre bon avec code unique et QR. Voici comment fonctionne Vengapass.",
    eyebrow: "Simple, rapide et sans prise de tête",
    h1: "Comment fonctionne Vengapass",
    lead: "Comment ça marche ? Trois étapes seulement vous séparent d’une sortie moins chère à Tenerife.",
    steps: [
      { t: "Explorez et découvrez", d: "Parcourez les offres et filtrez par catégorie, zone ou type d’expérience." },
      { t: "Achat sécurisé", d: "Paiement 100 % sécurisé traité par Stripe. Vous recevez immédiatement votre code et votre facture." },
      { t: "Profitez et économisez", d: "Présentez votre code dans l’établissement et profitez de votre expérience à prix réduit." },
    ],
    advantages: "Avantages",
    benefits: "Ce que vous y gagnez",
    perks: [
      { t: "Dépensez moins", d: "Des réductions exclusives sur des expériences et des restaurants locaux." },
      { t: "Un large choix", d: "Gastronomie, activités, bien-être, sorties et bien plus encore." },
      { t: "Simple et rapide", d: "Achetez en ligne en quelques secondes et recevez votre code dans la foulée." },
      { t: "Sans prise de tête", d: "Des codes uniques, valables et faciles à utiliser." },
      { t: "Idéal à offrir", d: "Un bon cadeau sans mention du prix, prêt à imprimer ou à transférer." },
      { t: "Sûr et fiable", d: "Paiements 100 % sécurisés avec Stripe et établissements vérifiés." },
    ],
    doubts: "Questions",
    faqTitle: "Questions fréquentes",
    seeDeals: "Voir les offres",
    writeUs: "Écrivez-nous",
    faq: [
      { q: "Comment vais-je recevoir mon bon ?", a: "Dès la fin de l’achat, votre code unique est envoyé à l’adresse e-mail que vous avez indiquée. Il apparaît aussi dans votre compte, rubrique « Mes bons »." },
      { q: "Où et comment utiliser mon bon ?", a: "Présentez votre code dans l’établissement au moment de payer ou de réserver. Le personnel le valide depuis son espace pro et applique votre réduction." },
      { q: "Combien de temps mon bon est-il valable ?", a: "La validité de chaque bon est indiquée dans l’offre. En général, il est valable 90 jours à compter de la date d’achat." },
      { q: "Puis-je offrir un bon ?", a: "Bien sûr ! Au paiement, cochez « C’est un cadeau » et indiquez le prénom de la personne. Nous vous envoyons un bon sans mention du prix, prêt à offrir." },
      { q: "Que se passe-t-il si l’établissement ferme ?", a: "Si l’établissement cesse son activité ou ne fournit pas le service, nous vous remboursons le montant sous forme de crédit Vengapass, valable 12 mois." },
      { q: "Dois-je réserver ?", a: "Oui, si l’offre l’indique. Lors de la réservation, donnez votre numéro de commande ; vous ne présentez le code du bon que le jour de la prestation." },
    ],
  },
  de: {
    title: "So funktioniert Vengapass: kaufen, erhalten, genießen",
    description: "Angebot wählen, sicher mit Stripe bezahlen und den Gutschein mit persönlichem Code und QR sofort erhalten. So funktioniert Vengapass.",
    eyebrow: "Einfach, schnell und unkompliziert",
    h1: "So funktioniert Vengapass",
    lead: "Nur drei Schritte bis zu deinem günstigeren Erlebnis auf Teneriffa.",
    steps: [
      { t: "Stöbern und entdecken", d: "Angebote durchsehen und nach Kategorie, Gebiet oder Art des Erlebnisses filtern." },
      { t: "Sicher bezahlen", d: "100 % sichere Zahlung über Stripe. Code und Rechnung bekommst du sofort." },
      { t: "Genießen und sparen", d: "Code beim Anbieter vorzeigen und das Erlebnis zum reduzierten Preis genießen." },
    ],
    advantages: "Vorteile",
    benefits: "Deine Vorteile",
    perks: [
      { t: "Mehr sparen", d: "Exklusive Rabatte auf lokale Erlebnisse und Restaurants." },
      { t: "Große Auswahl", d: "Gastronomie, Aktivitäten, Wellness, Freizeit und vieles mehr." },
      { t: "Schnell und einfach", d: "In Sekunden online kaufen und den Code sofort erhalten." },
      { t: "Unkompliziert", d: "Persönliche Codes, ganz einfach einzulösen." },
      { t: "Ideal zum Verschenken", d: "Geschenkgutschein ohne Preisangabe, zum Ausdrucken oder Weiterleiten." },
      { t: "Sicher und zuverlässig", d: "100 % sichere Zahlungen mit Stripe und geprüfte Anbieter." },
    ],
    doubts: "Fragen",
    faqTitle: "Häufige Fragen",
    seeDeals: "Angebote ansehen",
    writeUs: "Schreib uns",
    faq: [
      { q: "Wie bekomme ich meinen Gutschein?", a: "Direkt nach dem Kauf schicken wir dir deinen persönlichen Code an die angegebene E-Mail-Adresse. Du findest ihn auch in deinem Konto unter „Meine Gutscheine“." },
      { q: "Wo und wie löse ich meinen Gutschein ein?", a: "Zeig deinen Code beim Anbieter vor, wenn du bezahlst oder reservierst. Das Personal bestätigt ihn im Partnerbereich und gewährt dir den Rabatt." },
      { q: "Wie lange ist mein Gutschein gültig?", a: "Die Gültigkeit steht beim jeweiligen Angebot. In der Regel gilt ein Gutschein 90 Tage ab Kaufdatum." },
      { q: "Kann ich einen Gutschein verschenken?", a: "Na klar! Wähl beim Bezahlen „Das ist ein Geschenk“ und gib den Namen der beschenkten Person ein. Wir schicken dir einen Gutschein ohne Preisangabe, fertig zum Überreichen." },
      { q: "Was passiert, wenn der Anbieter schließt?", a: "Stellt der Anbieter seinen Betrieb ein oder erbringt er die Leistung nicht, erstatten wir dir den Betrag als Vengapass-Guthaben, gültig 12 Monate." },
      { q: "Muss ich reservieren?", a: "Wenn es im Angebot steht, ja. Gib bei der Reservierung deine Bestellnummer an; den Gutscheincode zeigst du erst am Tag der Leistung vor." },
    ],
  },
  it: {
    title: "Come funziona Vengapass: compra, ricevi, divertiti",
    description: "Scegli un’offerta, paga in sicurezza con Stripe e ricevi subito il tuo buono con codice unico e QR. Ecco come funziona Vengapass.",
    eyebrow: "Facile, veloce e senza complicazioni",
    h1: "Come funziona Vengapass",
    lead: "Ecco come funziona: bastano tre passi per vivere Tenerife spendendo meno.",
    steps: [
      { t: "Esplora e scopri", d: "Sfoglia le offerte e filtra per categoria, zona o tipo di esperienza." },
      { t: "Acquisto sicuro", d: "Pagamento sicuro al 100% gestito da Stripe. Ricevi subito il codice e la fattura." },
      { t: "Divertiti e risparmia", d: "Mostra il codice al locale e goditi l’esperienza a prezzo scontato." },
    ],
    advantages: "Vantaggi",
    benefits: "I vantaggi per te",
    perks: [
      { t: "Spendi meno", d: "Sconti esclusivi su esperienze e ristoranti locali." },
      { t: "Tanta scelta", d: "Gastronomia, attività, benessere, svago e molto altro." },
      { t: "Facile e veloce", d: "Compri online in pochi secondi e ricevi subito il codice." },
      { t: "Senza complicazioni", d: "Codici unici, validi e facili da usare." },
      { t: "Perfetto da regalare", d: "Buono regalo senza prezzo indicato, pronto da stampare o inoltrare." },
      { t: "Sicuro e affidabile", d: "Pagamenti sicuri al 100% con Stripe e attività verificate." },
    ],
    doubts: "Hai dubbi?",
    faqTitle: "Domande frequenti",
    seeDeals: "Vedi le offerte",
    writeUs: "Scrivici",
    faq: [
      { q: "Come ricevo il mio buono?", a: "Appena completato l’acquisto, ricevi subito il tuo codice unico all’indirizzo email che ci hai indicato. Lo trovi anche nel tuo account, in «I miei buoni»." },
      { q: "Dove e come uso il mio buono?", a: "Mostra il codice al locale al momento di pagare o di prenotare. Il personale lo convalida dal suo pannello e applica lo sconto." },
      { q: "Per quanto tempo è valido il buono?", a: "La validità di ogni buono è indicata nell’offerta. In genere vale 90 giorni dalla data di acquisto." },
      { q: "Posso regalare un buono?", a: "Certo! Al pagamento seleziona «È un regalo» e scrivi il nome della persona. Ti inviamo un buono senza prezzo indicato, pronto da consegnare." },
      { q: "Cosa succede se il locale chiude?", a: "Se l’attività chiude o non fornisce il servizio, ti rimborsiamo l’importo come credito Vengapass, valido 12 mesi." },
      { q: "Devo prenotare?", a: "Sì, se l’offerta lo indica. Quando prenoti comunica il numero d’ordine; il codice del buono va mostrato solo il giorno del servizio." },
    ],
  },
  ru: {
    title: "Как работает Vengapass: выбрали, оплатили, отдыхаете",
    description: "Выберите предложение, оплатите через Stripe и сразу получите купон с уникальным кодом и QR-кодом. Рассказываем, как работает Vengapass.",
    eyebrow: "Просто, быстро и без хлопот",
    h1: "Как работает Vengapass",
    lead: "Вот как это работает: три простых шага — и отдых на Тенерифе обходится дешевле.",
    steps: [
      { t: "Выбирайте", d: "Листайте предложения и фильтруйте их по категории, району или типу отдыха." },
      { t: "Безопасная покупка", d: "Надёжная оплата через Stripe. Код и счёт приходят сразу." },
      { t: "Отдыхайте и экономьте", d: "Покажите код в заведении — и получите всё со скидкой." },
    ],
    advantages: "Преимущества",
    benefits: "Что вы получаете",
    perks: [
      { t: "Больше экономии", d: "Эксклюзивные скидки в ресторанах и на развлечения острова." },
      { t: "Большой выбор", d: "Рестораны, активный отдых, спа, вечеринки и многое другое." },
      { t: "Быстро и просто", d: "Покупка онлайн за секунды, код приходит сразу." },
      { t: "Без хлопот", d: "Уникальный код, которым легко воспользоваться." },
      { t: "Отличный подарок", d: "Подарочный сертификат без цены — можно распечатать или переслать." },
      { t: "Надёжно и безопасно", d: "Защищённые платежи через Stripe и только проверенные заведения." },
    ],
    doubts: "Вопросы",
    faqTitle: "Частые вопросы",
    seeDeals: "Смотреть предложения",
    writeUs: "Напишите нам",
    faq: [
      { q: "Как я получу купон?", a: "Сразу после покупки уникальный код придёт на указанный вами e-mail. Он также появится в вашем аккаунте в разделе «Мои купоны»." },
      { q: "Где и как использовать купон?", a: "Покажите код в заведении при оплате или бронировании. Сотрудники проверят его в своей панели и применят скидку." },
      { q: "Сколько действует купон?", a: "Срок действия каждого купона указан в предложении. Обычно это 90 дней с даты покупки." },
      { q: "Можно ли подарить купон?", a: "Конечно! При оплате отметьте «Это подарок» и укажите имя получателя. Мы пришлём вам купон без цены, готовый к вручению." },
      { q: "Что, если заведение закроется?", a: "Если заведение прекратит работу или не окажет услугу, мы зачислим сумму на ваш баланс в Vengapass — им можно воспользоваться в течение 12 месяцев." },
      { q: "Нужно ли бронировать?", a: "Да, если это указано в предложении. При бронировании назовите номер заказа; а сам код купона показывайте только в день визита." },
    ],
  },
};

const STEP_ICONS = [Search, CreditCard, QrCode];
const PERK_ICONS = [Sparkles, Layers, Zap, CalendarCheck, Gift, ShieldCheck];

export async function generateMetadata({ params }: PageProps<"/[lang]/como-funciona">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  return pageMeta({ lang, esPath: "/como-funciona", title: t.title, description: clip(t.description) });
}

const CRUMB: Record<Lang, string> = { es: "Cómo funciona", en: "How it works", fr: "Comment ça marche", de: "So funktioniert’s", it: "Come funziona", ru: "Как это работает" };

export default async function HowItWorks({ params }: PageProps<"/[lang]/como-funciona">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  return (
    <>
      <JsonLd data={faqJsonLd(t.faq)} />
      <div className="container-x pt-4"><Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: COMMON[lang].crumbHome }, { label: CRUMB[lang] }]} /></div>
      <section className="bg-grain">
        <div className="container-x py-16 text-center lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-magenta-500">{t.eyebrow}</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-5xl font-extrabold leading-tight sm:text-6xl">{t.h1}</h1>
          <h2 className="mx-auto mt-5 max-w-xl font-sans text-lg font-normal tracking-normal text-black/65">{t.lead}</h2>
        </div>
      </section>

      <section className="container-x -mt-6 grid gap-6 md:grid-cols-3">
        {t.steps.map((s, i) => {
          const Icon = STEP_ICONS[i];
          return (
            <div key={s.t} className="card relative p-8">
              <span className="font-display text-6xl font-extrabold text-brand-100">{i + 1}</span>
              <span className="absolute right-8 top-8 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 text-white"><Icon className="size-6" /></span>
              <h2 className="mt-2 text-2xl font-bold">{s.t}</h2>
              <p className="mt-2 text-black/60">{s.d}</p>
            </div>
          );
        })}
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow={t.advantages} title={t.benefits} center />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.perks.map((b, i) => {
            const Icon = PERK_ICONS[i];
            return (
              <div key={b.t} className="flex gap-4 rounded-3xl bg-mist p-6">
                <Icon className="size-6 shrink-0 text-brand-600" />
                <div>
                  <h3 className="font-bold">{b.t}</h3>
                  <p className="mt-1 text-sm text-black/60">{b.d}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-x max-w-3xl">
        <SectionTitle eyebrow={t.doubts} title={t.faqTitle} center />
        <Faq items={t.faq} />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href={lp(lang, "/tienda")} className="btn-primary px-7 py-3.5">{t.seeDeals}</Link>
          <a href="mailto:info@vengapass.com" className="btn-ghost px-7 py-3.5"><Mail className="size-4" /> {t.writeUs}</a>
        </div>
      </section>
    </>
  );
}
