import type { Metadata } from "next";
import { clip, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { COMMON } from "@/lib/i18n/common";
import { ArrowRight, BarChart3, Check, Globe2, Megaphone, Plus, QrCode, ScanLine, Store, Users, Wallet, Wrench } from "lucide-react";
import { Breadcrumbs, Faq, JsonLd, SectionTitle, faqJsonLd } from "@/components/ui";
import type { Lang } from "@/lib/i18n/config";
import { landingsFor } from "@/lib/i18n/localize";
import { lp } from "@/lib/i18n/paths";

const T = {
  es: {
    title: "Vende en Vengapass: más clientes para tu negocio en Tenerife",
    description: "Publica tus ofertas gratis y llega a turistas y residentes en Tenerife. Sin cuota fija: tú eliges la comisión por venta, desde 0 %.",
    faq: [
      { q: "¿Cuánto cuesta formar parte?", a: "El alta y la presencia en la web son gratis. La comisión por venta la eliges tú: puedes empezar con 0 %, poner 1 % o la que quieras. Te recomendamos un mínimo del 5 % para que podamos promocionar tus ofertas. Los paquetes Básico y Marketing son opcionales." },
      { q: "¿Puedo modificar mis ofertas?", a: "Sí. Puedes crear, pausar o eliminar ofertas cuando quieras desde tu panel." },
      { q: "¿Cómo recibo mis pagos?", a: "Te pagamos por transferencia los bonos canjeados en tu negocio, cada mes. En el panel ves lo pendiente y lo ya cobrado." },
      { q: "¿Cómo valido los bonos?", a: "Desde el móvil: escaneas el QR del cliente o escribes el código. El sistema te dice al momento si es válido, ya usado o caducado." },
      { q: "¿Necesito conocimientos técnicos?", a: "No. El panel es muy sencillo y te ayudamos a crear la primera oferta, fotos incluidas." },
      { q: "¿Pueden validar bonos mis empleados?", a: "Sí. Crea usuarios de empleado que solo pueden validar bonos, sin ver tus ventas ni tus pagos." },
    ],
    chip: "🚀 Tú eliges tu comisión · desde 0 %",
    h1: "Promociona tu negocio en Tenerife sin coste",
    lead: "Publica una oferta, llega a turistas y residentes de Tenerife y llena tus horas flojas. Solo pagas cuando vendes.",
    register: "Registra tu negocio gratis",
    demo: "Ver el panel (demo)",
    bullets: ["Alta gratuita", "Sin permanencia", "Pagos mensuales", "En 6 idiomas"],
    panel: "Tu panel · Noviembre",
    live: "● En directo",
    stats: [["Vendidos", "48"], ["Canjeados", "31"], ["A cobrar", "3.270 €"]],
    validate: "Validar bono",
    valid: "Válido ✓",
    stepsEyebrow: "En tres pasos",
    stepsTitle: "Empieza a vender con tu negocio esta semana",
    steps: [
      { t: "Regístrate gratis", d: "Rellena el formulario con los datos de tu negocio. Revisamos la solicitud y activamos tu cuenta en 24–48 h." },
      { t: "Crea tu oferta", d: "Define el precio, el descuento, los días y el número de bonos. Te ayudamos con fotos y textos." },
      { t: "Empieza a vender", d: "Activa la oferta y recibe clientes. Valida los bonos desde el móvil y cobra cada mes." },
    ],
    panelEyebrow: "Tu panel",
    panelTitle: "Todo lo que necesitas, en el móvil",
    features: [
      { t: "Ofertas", d: "Crea, pausa y edita ofertas. Límite de bonos, días y horarios." },
      { t: "Validación con QR", d: "Escanea o teclea el código. Aviso inmediato si ya se usó." },
      { t: "Estadísticas", d: "Visitas, ventas, canjes y de dónde vienen tus clientes." },
      { t: "Pagos", d: "Lo que vas a cobrar este mes y el historial de transferencias." },
      { t: "Equipo", d: "Usuarios para tus empleados que solo validan bonos." },
      { t: "Seis idiomas", d: "Tu oferta en español, inglés, alemán, francés, italiano y ruso para llegar a más turistas." },
    ],
    priceEyebrow: "Precio",
    doubts: "Dudas",
    faqTitle: "Preguntas frecuentes",
    guides: "Guías por sector",
    apply: "Solicitar alta gratuita",
  },
  en: {
    title: "Sell on Vengapass: more customers for your business in Tenerife",
    description: "List your deals for free and reach tourists and residents in Tenerife. No fixed fee: you choose your commission per sale, from 0%.",
    faq: [
      { q: "How much does it cost to join?", a: "Signing up and being listed on the site are free. You choose the commission per sale: start at 0%, set 1% or whatever you like. We recommend at least 5% so we can promote your deals. The Basic and Marketing packages are optional." },
      { q: "Can I change my deals?", a: "Yes. You can create, pause or delete deals whenever you like from your dashboard." },
      { q: "How do I get paid?", a: "We pay you by bank transfer for the vouchers redeemed at your business, every month. In the dashboard you see what is pending and what you have already received." },
      { q: "How do I validate vouchers?", a: "From your phone: scan the customer's QR or type in the code. The system tells you straight away if it is valid, already used or expired." },
      { q: "Do I need technical skills?", a: "No. The dashboard is very simple and we help you create your first deal, photos included." },
      { q: "Can my staff validate vouchers?", a: "Yes. Create staff users who can only validate vouchers, without seeing your sales or payments." },
    ],
    chip: "🚀 You choose your commission · from 0%",
    h1: "Promote your Tenerife business at no cost",
    lead: "Publish a deal, reach tourists and residents of Tenerife and fill your quiet hours. You only pay when you sell.",
    register: "List your business for free",
    demo: "See the dashboard (demo)",
    bullets: ["Free sign-up", "No lock-in", "Monthly payments", "In 6 languages"],
    panel: "Your dashboard · November",
    live: "● Live",
    stats: [["Sold", "48"], ["Redeemed", "31"], ["To be paid", "€3,270"]],
    validate: "Validate voucher",
    valid: "Valid ✓",
    stepsEyebrow: "In three steps",
    stepsTitle: "Get your business selling this week",
    steps: [
      { t: "Sign up for free", d: "Fill in the form with your business details. We review the application and activate your account within 24–48 h." },
      { t: "Create your deal", d: "Set the price, the discount, the days and the number of vouchers. We help with photos and text." },
      { t: "Start selling", d: "Activate the deal and get customers. Validate vouchers from your phone and get paid every month." },
    ],
    panelEyebrow: "Your dashboard",
    panelTitle: "Everything you need, on your phone",
    features: [
      { t: "Deals", d: "Create, pause and edit deals. Voucher limits, days and times." },
      { t: "QR validation", d: "Scan or type the code. Instant warning if it was already used." },
      { t: "Statistics", d: "Visits, sales, redemptions and where your customers come from." },
      { t: "Payments", d: "What you will be paid this month and your transfer history." },
      { t: "Team", d: "Users for your staff who can only validate vouchers." },
      { t: "Six languages", d: "Your deal in Spanish, English, German, French, Italian and Russian to reach more tourists." },
    ],
    priceEyebrow: "Pricing",
    doubts: "Questions",
    faqTitle: "Frequently asked questions",
    guides: "Guides by sector",
    apply: "Apply for free",
  },
  fr: {
    title: "Vendez sur Vengapass : plus de clients à Tenerife",
    description: "Publiez vos offres gratuitement et touchez touristes et résidents à Tenerife. Sans abonnement : vous choisissez votre commission par vente, à partir de 0 %.",
    faq: [
      { q: "Combien coûte l’inscription ?", a: "L’inscription et la présence sur le site sont gratuites. C’est vous qui choisissez la commission par vente : commencez à 0 %, passez à 1 % ou au taux de votre choix. Nous recommandons au moins 5 % pour pouvoir promouvoir vos offres. Les packs Essentiel et Marketing sont optionnels." },
      { q: "Puis-je modifier mes offres ?", a: "Oui. Vous pouvez créer, suspendre ou supprimer vos offres quand vous le souhaitez depuis votre espace." },
      { q: "Comment suis-je payé ?", a: "Nous vous versons chaque mois, par virement, le montant des bons utilisés dans votre établissement. Votre espace affiche les montants en attente et ceux déjà versés." },
      { q: "Comment valider les bons ?", a: "Depuis votre mobile : scannez le QR du client ou saisissez le code. Le système vous indique immédiatement s’il est valable, déjà utilisé ou expiré." },
      { q: "Faut-il des compétences techniques ?", a: "Non. L’espace est très simple et nous vous aidons à créer votre première offre, photos comprises." },
      { q: "Mes employés peuvent-ils valider les bons ?", a: "Oui. Créez des accès employés limités à la validation des bons, sans visibilité sur vos ventes ni vos paiements." },
    ],
    chip: "🚀 Vous choisissez votre commission · dès 0 %",
    h1: "Faites connaître votre établissement à Tenerife gratuitement",
    lead: "Publiez une offre, touchez touristes et résidents de Tenerife et remplissez vos heures creuses. Vous ne payez que si vous vendez.",
    register: "Inscrivez votre établissement gratuitement",
    demo: "Voir la démo de l’espace pro",
    bullets: ["Inscription gratuite", "Sans engagement", "Paiements mensuels", "En 6 langues"],
    panel: "Votre espace · Novembre",
    live: "● En direct",
    stats: [["Vendus", "48"], ["Utilisés", "31"], ["À percevoir", "3 270 €"]],
    validate: "Valider un bon",
    valid: "Valable ✓",
    stepsEyebrow: "En trois étapes",
    stepsTitle: "Votre établissement en vente dès cette semaine",
    steps: [
      { t: "Inscrivez-vous gratuitement", d: "Remplissez le formulaire avec les informations de votre établissement. Nous examinons votre demande et activons votre compte sous 24 à 48 h." },
      { t: "Créez votre offre", d: "Fixez le prix, la réduction, les jours et le nombre de bons. Nous vous aidons pour les photos et les textes." },
      { t: "Commencez à vendre", d: "Activez l’offre et accueillez de nouveaux clients. Validez les bons depuis votre mobile et recevez vos paiements chaque mois." },
    ],
    panelEyebrow: "Votre espace",
    panelTitle: "Tout ce qu’il vous faut, sur votre mobile",
    features: [
      { t: "Offres", d: "Créez, suspendez et modifiez vos offres. Limite de bons, jours et horaires." },
      { t: "Validation par QR", d: "Scannez ou saisissez le code. Alerte immédiate s’il a déjà été utilisé." },
      { t: "Statistiques", d: "Visites, ventes, bons utilisés et provenance de vos clients." },
      { t: "Paiements", d: "Le montant à percevoir ce mois-ci et l’historique de vos virements." },
      { t: "Équipe", d: "Des comptes pour vos employés, limités à la validation des bons." },
      { t: "Six langues", d: "Votre offre en espagnol, anglais, allemand, français, italien et russe pour toucher plus de touristes." },
    ],
    priceEyebrow: "Tarifs",
    doubts: "Questions",
    faqTitle: "Questions fréquentes",
    guides: "Guides par secteur",
    apply: "Demander une inscription gratuite",
  },
  de: {
    title: "Verkaufen auf Vengapass: mehr Kunden auf Teneriffa",
    description: "Stellen Sie Ihre Angebote kostenlos ein und erreichen Sie Urlauber und Einheimische auf Teneriffa. Keine Grundgebühr: Sie wählen Ihre Provision pro Verkauf selbst, ab 0 %.",
    faq: [
      { q: "Was kostet die Teilnahme?", a: "Anmeldung und Präsenz auf der Plattform sind kostenlos. Die Provision pro Verkauf wählen Sie selbst: Starten Sie mit 0 %, nehmen Sie 1 % oder einen anderen Satz. Wir empfehlen mindestens 5 %, damit wir Ihre Angebote bewerben können. Die Pakete Basis und Marketing sind optional." },
      { q: "Kann ich meine Angebote ändern?", a: "Ja. Sie können Angebote jederzeit in Ihrem Partnerbereich erstellen, pausieren oder löschen." },
      { q: "Wie werde ich bezahlt?", a: "Wir überweisen Ihnen jeden Monat den Betrag für die in Ihrem Betrieb eingelösten Gutscheine. Im Partnerbereich sehen Sie offene und bereits ausgezahlte Beträge." },
      { q: "Wie löse ich Gutscheine ein?", a: "Per Smartphone: QR-Code des Kunden scannen oder Code eintippen. Das System zeigt sofort an, ob er gültig, bereits eingelöst oder abgelaufen ist." },
      { q: "Brauche ich technische Kenntnisse?", a: "Nein. Der Partnerbereich ist ganz einfach zu bedienen, und wir helfen Ihnen beim ersten Angebot – inklusive Fotos." },
      { q: "Können meine Mitarbeiter Gutscheine einlösen?", a: "Ja. Legen Sie Mitarbeiterkonten an, die nur Gutscheine einlösen können, ohne Ihre Verkäufe oder Auszahlungen zu sehen." },
    ],
    chip: "🚀 Ihre Provision wählen Sie selbst · ab 0 %",
    h1: "Werben Sie kostenlos für Ihr Unternehmen auf Teneriffa",
    lead: "Stellen Sie ein Angebot ein, erreichen Sie Urlauber und Einheimische auf Teneriffa und füllen Sie ruhige Zeiten. Sie zahlen nur, wenn Sie verkaufen.",
    register: "Ihr Unternehmen kostenlos eintragen",
    demo: "Partnerbereich ansehen (Demo)",
    bullets: ["Kostenlose Anmeldung", "Keine Mindestlaufzeit", "Monatliche Auszahlung", "In 6 Sprachen"],
    panel: "Ihr Partnerbereich · November",
    live: "● Live",
    stats: [["Verkauft", "48"], ["Eingelöst", "31"], ["Auszuzahlen", "3.270 €"]],
    validate: "Gutschein einlösen",
    valid: "Gültig ✓",
    stepsEyebrow: "In drei Schritten",
    stepsTitle: "Ihr Unternehmen verkauft schon diese Woche",
    steps: [
      { t: "Kostenlos registrieren", d: "Füllen Sie das Formular mit den Daten Ihres Unternehmens aus. Wir prüfen die Anfrage und schalten Ihr Konto innerhalb von 24–48 Std. frei." },
      { t: "Angebot erstellen", d: "Legen Sie Preis, Rabatt, Tage und Anzahl der Gutscheine fest. Bei Fotos und Texten helfen wir Ihnen." },
      { t: "Verkaufen", d: "Angebot aktivieren, Gäste empfangen und Gutscheine per Smartphone einlösen. Die Auszahlung kommt jeden Monat." },
    ],
    panelEyebrow: "Ihr Partnerbereich",
    panelTitle: "Alles, was Sie brauchen, auf dem Smartphone",
    features: [
      { t: "Angebote", d: "Angebote erstellen, pausieren und bearbeiten. Gutscheinlimit, Tage und Uhrzeiten." },
      { t: "QR-Einlösung", d: "Code scannen oder eintippen. Sofortiger Hinweis, falls er schon eingelöst wurde." },
      { t: "Statistiken", d: "Aufrufe, Verkäufe, Einlösungen und woher Ihre Kunden kommen." },
      { t: "Auszahlungen", d: "Was Sie diesen Monat bekommen, und alle bisherigen Überweisungen." },
      { t: "Team", d: "Konten für Ihre Mitarbeiter, die nur Gutscheine einlösen können." },
      { t: "Sechs Sprachen", d: "Ihr Angebot auf Spanisch, Englisch, Deutsch, Französisch, Italienisch und Russisch – so erreichen Sie mehr Urlauber." },
    ],
    priceEyebrow: "Preise",
    doubts: "Fragen",
    faqTitle: "Häufige Fragen",
    guides: "Leitfäden nach Branche",
    apply: "Kostenlos registrieren",
  },
  it: {
    title: "Vendi su Vengapass: più clienti per il tuo locale a Tenerife",
    description: "Pubblica le tue offerte gratis e raggiungi turisti e residenti a Tenerife. Nessun canone fisso: scegli tu la commissione per vendita, da 0%.",
    faq: [
      { q: "Quanto costa partecipare?", a: "L’iscrizione e la presenza sul sito sono gratuite. La commissione per vendita la scegli tu: parti da 0%, metti 1% o quella che preferisci. Ti consigliamo almeno il 5% per poter promuovere le tue offerte. I pacchetti Base e Marketing sono opzionali." },
      { q: "Posso modificare le mie offerte?", a: "Sì. Puoi creare, mettere in pausa o eliminare le offerte quando vuoi dal tuo pannello." },
      { q: "Come ricevo i pagamenti?", a: "Ogni mese ti paghiamo con bonifico i buoni riscattati nella tua attività. Nel pannello vedi quanto è in sospeso e quanto hai già incassato." },
      { q: "Come convalido i buoni?", a: "Dal telefono: scansioni il QR del cliente o digiti il codice. Il sistema ti dice subito se è valido, già usato o scaduto." },
      { q: "Servono competenze tecniche?", a: "No. Il pannello è semplicissimo e ti aiutiamo a creare la prima offerta, foto comprese." },
      { q: "I miei dipendenti possono convalidare i buoni?", a: "Sì. Crea account per i dipendenti abilitati solo alla convalida dei buoni, senza accesso a vendite e pagamenti." },
    ],
    chip: "🚀 Scegli tu la commissione · da 0%",
    h1: "Promuovi la tua attività a Tenerife a costo zero",
    lead: "Pubblica un’offerta, raggiungi turisti e residenti di Tenerife e riempi le ore morte. Paghi solo quando vendi.",
    register: "Registra la tua attività gratis",
    demo: "Vedi il pannello (demo)",
    bullets: ["Iscrizione gratuita", "Nessun vincolo", "Pagamenti mensili", "In 6 lingue"],
    panel: "Il tuo pannello · Novembre",
    live: "● In diretta",
    stats: [["Venduti", "48"], ["Riscattati", "31"], ["Da incassare", "3.270 €"]],
    validate: "Convalida un buono",
    valid: "Valido ✓",
    stepsEyebrow: "In tre passi",
    stepsTitle: "La tua attività in vendita già questa settimana",
    steps: [
      { t: "Registrati gratis", d: "Compila il modulo con i dati della tua attività. Esaminiamo la richiesta e attiviamo il tuo account in 24–48 h." },
      { t: "Crea la tua offerta", d: "Definisci prezzo, sconto, giorni e numero di buoni. Ti aiutiamo con foto e testi." },
      { t: "Inizia a vendere", d: "Attiva l’offerta e accogli nuovi clienti. Convalida i buoni dal telefono e incassa ogni mese." },
    ],
    panelEyebrow: "Il tuo pannello",
    panelTitle: "Tutto quello che ti serve, sul telefono",
    features: [
      { t: "Offerte", d: "Crea, metti in pausa e modifica le offerte. Limite di buoni, giorni e orari." },
      { t: "Convalida con QR", d: "Scansiona o digita il codice. Avviso immediato se è già stato usato." },
      { t: "Statistiche", d: "Visite, vendite, riscatti e da dove arrivano i tuoi clienti." },
      { t: "Pagamenti", d: "Quanto incasserai questo mese e lo storico dei bonifici." },
      { t: "Team", d: "Account per i tuoi dipendenti, abilitati solo alla convalida dei buoni." },
      { t: "Sei lingue", d: "La tua offerta in spagnolo, inglese, tedesco, francese, italiano e russo per raggiungere più turisti." },
    ],
    priceEyebrow: "Prezzi",
    doubts: "Hai dubbi?",
    faqTitle: "Domande frequenti",
    guides: "Guide per settore",
    apply: "Richiedi l’iscrizione gratuita",
  },
  ru: {
    title: "Продавайте на Vengapass: больше клиентов на Тенерифе",
    description: "Размещайте предложения бесплатно и привлекайте туристов и жителей Тенерифе. Без абонплаты: комиссию с продаж выбираете вы, от 0 %.",
    faq: [
      { q: "Сколько стоит участие?", a: "Регистрация и размещение на сайте бесплатны. Комиссию с продаж выбираете вы: начните с 0 %, поставьте 1 % или любую другую. Мы рекомендуем не меньше 5 %, чтобы продвигать ваши предложения. Пакеты «Базовый» и «Маркетинг» — по желанию." },
      { q: "Можно ли менять предложения?", a: "Да. Создавайте, приостанавливайте или удаляйте предложения в любой момент в своей панели." },
      { q: "Как я получаю выплаты?", a: "Каждый месяц мы переводим вам на счёт деньги за купоны, погашенные в вашем заведении. В панели видно, что ожидает выплаты и что уже получено." },
      { q: "Как погашать купоны?", a: "С телефона: отсканируйте QR-код клиента или введите код. Система сразу покажет, действителен ли купон, использован или истёк." },
      { q: "Нужны ли технические знания?", a: "Нет. Панель очень простая, а с первым предложением и фотографиями мы поможем." },
      { q: "Могут ли сотрудники погашать купоны?", a: "Да. Создайте учётные записи для сотрудников, которые могут только погашать купоны и не видят ваши продажи и выплаты." },
    ],
    chip: "🚀 Комиссию выбираете вы · от 0 %",
    h1: "Продвигайте свой бизнес на Тенерифе бесплатно",
    lead: "Разместите предложение, привлеките туристов и жителей Тенерифе и загрузите спокойные часы. Платите только с продаж.",
    register: "Добавьте своё заведение бесплатно",
    demo: "Посмотреть панель (демо)",
    bullets: ["Бесплатная регистрация", "Без обязательств", "Ежемесячные выплаты", "На 6 языках"],
    panel: "Ваша панель · Ноябрь",
    live: "● Онлайн",
    stats: [["Продано", "48"], ["Погашено", "31"], ["К выплате", "3 270 €"]],
    validate: "Погасить купон",
    valid: "Действителен ✓",
    stepsEyebrow: "Три шага",
    stepsTitle: "Ваш бизнес начнёт продавать уже на этой неделе",
    steps: [
      { t: "Зарегистрируйтесь бесплатно", d: "Заполните форму с данными заведения. Мы рассмотрим заявку и активируем аккаунт в течение 24–48 ч." },
      { t: "Создайте предложение", d: "Укажите цену, скидку, дни и количество купонов. С фото и текстами поможем." },
      { t: "Начните продавать", d: "Запустите предложение и принимайте гостей. Погашайте купоны с телефона и получайте выплаты каждый месяц." },
    ],
    panelEyebrow: "Ваша панель",
    panelTitle: "Всё необходимое — в телефоне",
    features: [
      { t: "Предложения", d: "Создавайте, приостанавливайте и редактируйте предложения. Лимит купонов, дни и часы." },
      { t: "Погашение по QR", d: "Отсканируйте или введите код — система сразу предупредит, если купон уже использован." },
      { t: "Статистика", d: "Просмотры, продажи, погашения и откуда приходят клиенты." },
      { t: "Выплаты", d: "Сколько вы получите в этом месяце и история переводов." },
      { t: "Команда", d: "Учётные записи для сотрудников, которые только погашают купоны." },
      { t: "Шесть языков", d: "Ваше предложение на испанском, английском, немецком, французском, итальянском и русском — для более широкой аудитории туристов." },
    ],
    priceEyebrow: "Стоимость",
    doubts: "Вопросы",
    faqTitle: "Частые вопросы",
    guides: "Руководства для бизнеса",
    apply: "Подать заявку бесплатно",
  },
};

type PriceCopy = {
  title: string; lead: string;
  choose: string; from: string; chooseSub: string; chooseList: string[];
  recTag: string; rec: string; recBig: string; recSub: string; recList: string[];
  scale: string;
  extrasEyebrow: string; extrasTitle: string; optional: string; ask: string;
  packs: { name: string; d: string; list: string[]; price: string }[];
  note: string;
};

const PRICE: Record<Lang, PriceCopy> = {
  es: {
    title: "Tú eliges tu comisión.",
    lead: "Sin cuota fija ni permanencia. Solo pagas un porcentaje sobre los bonos que vendes, y ese porcentaje lo decides tú.",
    choose: "Tu comisión", from: "desde 0 %",
    chooseSub: "por bono vendido. Empieza con 0 %, pon 1 % o la que quieras.",
    chooseList: ["Alta y ficha de negocio gratis", "Ofertas ilimitadas", "Panel y validación con QR", "Pagos mensuales"],
    recTag: "Recomendado", rec: "Nuestra recomendación", recBig: "5 % o más",
    recSub: "Con un mínimo del 5 % podemos invertir en dar visibilidad a tus ofertas. Los grandes portales cobran 20–30 %.",
    recList: ["Todo lo anterior", "Destacados en la portada", "Campañas en Google y redes", "Soporte local en Tenerife"],
    scale: "Elige tu porcentaje",
    extrasEyebrow: "Paquetes opcionales", extrasTitle: "Extras para tu negocio, solo si los necesitas",
    optional: "Opcional", ask: "Pedir información",
    packs: [
      { name: "Paquete Básico", d: "Pequeñas mejoras y reparaciones en tu local, para que luzca a punto.",
        list: ["Pequeñas reparaciones y arreglos", "Actualizaciones básicas del local", "Presupuesto previo, sin compromiso"], price: "Según presupuesto" },
      { name: "Paquete Marketing", d: "Te ayudamos a vender más con contenido y campañas.",
        list: ["Fotos y textos profesionales para tus ofertas", "Campañas en Instagram, Facebook y Google", "Destacado en la portada y en la newsletter"], price: "A medida" },
    ],
    note: "Al darte de alta nos dices qué comisión quieres, y puedes cambiarla más adelante. Los paquetes se contratan aparte y son totalmente opcionales.",
  },
  en: {
    title: "You choose your commission.",
    lead: "No fixed fee, no lock-in. You only pay a percentage on the vouchers you sell, and you decide that percentage.",
    choose: "Your commission", from: "from 0%",
    chooseSub: "per voucher sold. Start at 0%, set 1% or whatever you like.",
    chooseList: ["Free sign-up and business page", "Unlimited deals", "Dashboard and QR validation", "Monthly payments"],
    recTag: "Recommended", rec: "Our recommendation", recBig: "5% or more",
    recSub: "With at least 5% we can invest in getting your deals seen. The big portals charge 20–30%.",
    recList: ["Everything above", "Featured on the home page", "Google and social campaigns", "Local support in Tenerife"],
    scale: "Pick your percentage",
    extrasEyebrow: "Optional packages", extrasTitle: "Extras for your business, only if you need them",
    optional: "Optional", ask: "Ask for details",
    packs: [
      { name: "Basic package", d: "Small improvements and repairs at your premises, so it looks its best.",
        list: ["Small repairs and fixes", "Basic updates to your premises", "Quote up front, no obligation"], price: "Quoted per job" },
      { name: "Marketing package", d: "We help you sell more with content and campaigns.",
        list: ["Professional photos and copy for your deals", "Instagram, Facebook and Google campaigns", "Featured on the home page and in the newsletter"], price: "Tailored" },
    ],
    note: "When you sign up, tell us the commission you want; you can change it later. Packages are booked separately and are entirely optional.",
  },
  fr: {
    title: "Vous choisissez votre commission.",
    lead: "Sans abonnement ni engagement. Vous ne payez qu’un pourcentage sur les bons vendus, et ce pourcentage, c’est vous qui le fixez.",
    choose: "Votre commission", from: "dès 0 %",
    chooseSub: "par bon vendu. Commencez à 0 %, passez à 1 % ou au taux de votre choix.",
    chooseList: ["Inscription et fiche établissement gratuites", "Offres illimitées", "Espace pro et validation par QR", "Paiements mensuels"],
    recTag: "Recommandé", rec: "Notre recommandation", recBig: "5 % ou plus",
    recSub: "Avec au moins 5 %, nous pouvons investir pour rendre vos offres visibles. Les grandes plateformes prennent 20 à 30 %.",
    recList: ["Tout ce qui précède", "Mise en avant sur la page d’accueil", "Campagnes Google et réseaux sociaux", "Assistance locale à Tenerife"],
    scale: "Choisissez votre taux",
    extrasEyebrow: "Packs optionnels", extrasTitle: "Des extras pour votre établissement, seulement si vous en avez besoin",
    optional: "Optionnel", ask: "Demander des infos",
    packs: [
      { name: "Pack Essentiel", d: "Petites améliorations et réparations dans votre établissement, pour qu’il soit impeccable.",
        list: ["Petites réparations et retouches", "Mises à jour de base de vos locaux", "Devis préalable, sans engagement"], price: "Sur devis" },
      { name: "Pack Marketing", d: "Nous vous aidons à vendre plus grâce au contenu et aux campagnes.",
        list: ["Photos et textes professionnels pour vos offres", "Campagnes Instagram, Facebook et Google", "Mise en avant sur l’accueil et dans la newsletter"], price: "Sur mesure" },
    ],
    note: "À l’inscription, indiquez-nous la commission souhaitée ; vous pourrez la modifier ensuite. Les packs se souscrivent à part et sont entièrement optionnels.",
  },
  de: {
    title: "Ihre Provision wählen Sie selbst.",
    lead: "Keine Grundgebühr, keine Bindung. Sie zahlen nur einen Prozentsatz auf verkaufte Gutscheine – und den legen Sie fest.",
    choose: "Ihre Provision", from: "ab 0 %",
    chooseSub: "pro verkauftem Gutschein. Starten Sie mit 0 %, nehmen Sie 1 % oder einen beliebigen Satz.",
    chooseList: ["Kostenlose Anmeldung und Unternehmensseite", "Unbegrenzt viele Angebote", "Partnerbereich und QR-Einlösung", "Monatliche Auszahlung"],
    recTag: "Empfohlen", rec: "Unsere Empfehlung", recBig: "5 % oder mehr",
    recSub: "Ab 5 % können wir in die Sichtbarkeit Ihrer Angebote investieren. Große Portale verlangen 20–30 %.",
    recList: ["Alles von oben", "Hervorhebung auf der Startseite", "Kampagnen bei Google und in sozialen Netzwerken", "Lokaler Support auf Teneriffa"],
    scale: "Wählen Sie Ihren Satz",
    extrasEyebrow: "Optionale Pakete", extrasTitle: "Extras für Ihr Unternehmen – nur wenn Sie sie brauchen",
    optional: "Optional", ask: "Infos anfragen",
    packs: [
      { name: "Basis-Paket", d: "Kleine Verbesserungen und Reparaturen in Ihrem Lokal, damit alles top aussieht.",
        list: ["Kleine Reparaturen und Ausbesserungen", "Einfache Modernisierungen im Lokal", "Kostenvoranschlag vorab, unverbindlich"], price: "Nach Kostenvoranschlag" },
      { name: "Marketing-Paket", d: "Wir helfen Ihnen, mit Inhalten und Kampagnen mehr zu verkaufen.",
        list: ["Professionelle Fotos und Texte für Ihre Angebote", "Kampagnen auf Instagram, Facebook und Google", "Hervorhebung auf der Startseite und im Newsletter"], price: "Individuell" },
    ],
    note: "Bei der Anmeldung nennen Sie uns Ihre gewünschte Provision; Sie können sie später ändern. Die Pakete werden separat gebucht und sind völlig optional.",
  },
  it: {
    title: "La commissione la scegli tu.",
    lead: "Nessun canone fisso e nessun vincolo. Paghi solo una percentuale sui buoni venduti, e quella percentuale la decidi tu.",
    choose: "La tua commissione", from: "da 0%",
    chooseSub: "per buono venduto. Parti da 0%, metti 1% o quella che preferisci.",
    chooseList: ["Iscrizione e scheda attività gratis", "Offerte illimitate", "Pannello e convalida con QR", "Pagamenti mensili"],
    recTag: "Consigliato", rec: "Il nostro consiglio", recBig: "5% o più",
    recSub: "Con almeno il 5% possiamo investire per dare visibilità alle tue offerte. I grandi portali chiedono il 20–30%.",
    recList: ["Tutto quanto sopra", "In evidenza in home page", "Campagne su Google e social", "Assistenza locale a Tenerife"],
    scale: "Scegli la tua percentuale",
    extrasEyebrow: "Pacchetti opzionali", extrasTitle: "Extra per la tua attività, solo se ti servono",
    optional: "Opzionale", ask: "Chiedi informazioni",
    packs: [
      { name: "Pacchetto Base", d: "Piccoli miglioramenti e riparazioni nel tuo locale, perché sia sempre in ordine.",
        list: ["Piccole riparazioni e sistemazioni", "Aggiornamenti di base del locale", "Preventivo prima, senza impegno"], price: "Su preventivo" },
      { name: "Pacchetto Marketing", d: "Ti aiutiamo a vendere di più con contenuti e campagne.",
        list: ["Foto e testi professionali per le tue offerte", "Campagne su Instagram, Facebook e Google", "In evidenza in home page e nella newsletter"], price: "Su misura" },
    ],
    note: "All’iscrizione ci indichi la commissione che vuoi, e puoi cambiarla in seguito. I pacchetti si acquistano a parte e sono del tutto opzionali.",
  },
  ru: {
    title: "Комиссию выбираете вы.",
    lead: "Без абонплаты и обязательств. Вы платите только процент с проданных купонов, и этот процент определяете сами.",
    choose: "Ваша комиссия", from: "от 0 %",
    chooseSub: "с каждого проданного купона. Начните с 0 %, поставьте 1 % или любую другую.",
    chooseList: ["Бесплатная регистрация и страница заведения", "Неограниченное число предложений", "Личный кабинет и проверка по QR", "Ежемесячные выплаты"],
    recTag: "Рекомендуем", rec: "Наша рекомендация", recBig: "5 % и выше",
    recSub: "При комиссии от 5 % мы можем вкладываться в продвижение ваших предложений. Крупные порталы берут 20–30 %.",
    recList: ["Всё, что выше", "Размещение на главной странице", "Кампании в Google и соцсетях", "Местная поддержка на Тенерифе"],
    scale: "Выберите свой процент",
    extrasEyebrow: "Дополнительные пакеты", extrasTitle: "Дополнительно для вашего бизнеса — только если нужно",
    optional: "По желанию", ask: "Узнать подробнее",
    packs: [
      { name: "Пакет «Базовый»", d: "Небольшие улучшения и ремонт в вашем заведении, чтобы всё выглядело отлично.",
        list: ["Мелкий ремонт и доработки", "Базовое обновление помещения", "Предварительная смета без обязательств"], price: "По смете" },
      { name: "Пакет «Маркетинг»", d: "Помогаем продавать больше с помощью контента и рекламы.",
        list: ["Профессиональные фото и тексты для предложений", "Кампании в Instagram, Facebook и Google", "Размещение на главной и в рассылке"], price: "Индивидуально" },
    ],
    note: "При регистрации сообщите нам желаемую комиссию — позже её можно изменить. Пакеты оформляются отдельно и полностью по желанию.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/para-negocios">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta({ lang, esPath: "/para-negocios", title: T[lang].title, description: clip(T[lang].description) });
}

const ICONS = [Store, QrCode, BarChart3, Wallet, Users, Globe2];

const RATES = [0, 1, 5, 10, 15];

const CRUMB: Record<Lang, string> = { es: "Para negocios", en: "For businesses", fr: "Professionnels", de: "Für Unternehmen", it: "Per le aziende", ru: "Для бизнеса" };

export default async function ForBusiness({ params }: PageProps<"/[lang]/para-negocios">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const p = PRICE[lang];
  const faq = t.faq;
  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <div className="container-x pt-4"><Breadcrumbs lang={lang} items={[{ href: lp(lang, "/"), label: COMMON[lang].crumbHome }, { label: CRUMB[lang] }]} /></div>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="bg-grain absolute inset-0" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="chip bg-white/10 text-sun-400">{t.chip}</p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl">{t.h1}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              {t.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={lp(lang, "/registro-de-vendedor")} className="btn-primary px-7 py-3.5 text-base">{t.register} <ArrowRight className="size-4" /></Link>
              <Link href={lp(lang, "/acceder")} className="btn bg-white/10 px-7 py-3.5 text-base text-white hover:bg-white/20">{t.demo}</Link>
            </div>
            <ul className="mt-8 grid max-w-md grid-cols-2 gap-2 text-sm text-white/75">
              {t.bullets.map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="size-4 text-emerald-400" />{t}</li>
              ))}
            </ul>
          </div>
          {/* Dashboard preview */}
          <div className="rounded-[2rem] bg-white p-5 text-ink shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="font-display font-bold">{t.panel}</p>
              <span className="chip bg-emerald-100 text-emerald-700">{t.live}</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {t.stats.map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-mist p-3">
                  <p className="text-[11px] text-black/50">{k}</p>
                  <p className="font-display text-xl font-extrabold">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex h-28 items-end gap-1.5 rounded-2xl bg-mist p-3">
              {[30, 45, 38, 60, 52, 75, 68, 90, 72, 85, 95, 80].map((h, i) => (
                <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-magenta-500" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-dashed border-brand-300 p-3">
              <ScanLine className="size-8 text-brand-600" />
              <div className="flex-1">
                <p className="text-xs text-black/50">{t.validate}</p>
                <p className="font-mono text-sm font-semibold">VP-TEID-E189</p>
              </div>
              <span className="chip bg-emerald-500 text-white">{t.valid}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow={t.stepsEyebrow} title={t.stepsTitle} center />
        <div className="grid gap-6 md:grid-cols-3">
          {t.steps.map((s, i) => (
            <div key={s.t} className="card p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 font-display text-xl font-extrabold text-white">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-black/60">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x">
        <div className="rounded-[2.5rem] bg-mist p-8 sm:p-12">
          <SectionTitle eyebrow={t.panelEyebrow} title={t.panelTitle} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.map((f, i) => {
              const Icon = ICONS[i];
              return (
              <div key={f.t} className="rounded-3xl bg-white p-6 shadow-card">
                <Icon className="size-6 text-brand-600" />
                <h3 className="mt-3 font-bold">{f.t}</h3>
                <p className="mt-1 text-sm text-black/60">{f.d}</p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="precio" className="container-x py-20">
        <SectionTitle eyebrow={t.priceEyebrow} title={p.title} center />
        <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-lg text-black/60">{p.lead}</p>
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="card p-8">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-black/45">{p.choose}</p>
            <p className="mt-2 font-display text-5xl font-extrabold">{p.from}</p>
            <p className="mt-1 text-black/55">{p.chooseSub}</p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-black/40">{p.scale}</p>
            <div className="mt-2 flex flex-wrap gap-2" aria-hidden="true">
              {RATES.map((r) => (
                <span
                  key={r}
                  className={
                    r === 5
                      ? "chip bg-gradient-to-r from-brand-600 to-magenta-500 px-3 py-1.5 text-sm font-bold text-white shadow-lg shadow-brand-600/20"
                      : r < 5
                        ? "chip bg-black/[.04] px-3 py-1.5 text-sm text-black/45"
                        : "chip bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700"
                  }
                >
                  {r} %{r === 5 && <> · {p.recTag}</>}
                </span>
              ))}
            </div>
            <ul className="mt-6 space-y-2 text-sm">
              {p.chooseList.map((x) => (
                <li key={x} className="flex gap-2"><Check className="size-4 text-emerald-600" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="card relative p-8 ring-2 ring-brand-500">
            <span className="chip absolute -top-3 right-6 bg-gradient-to-r from-brand-600 to-magenta-500 text-white shadow-lg">★ {p.recTag}</span>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-brand-600">{p.rec}</p>
            <p className="mt-2 font-display text-5xl font-extrabold">{p.recBig}</p>
            <p className="mt-1 text-black/55">{p.recSub}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {p.recList.map((x) => (
                <li key={x} className="flex gap-2"><Check className="size-4 text-emerald-600" />{x}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <p className="text-center font-display text-sm font-bold uppercase tracking-[.2em] text-magenta-500">{p.extrasEyebrow}</p>
          <h3 className="mt-2 text-center font-display text-2xl font-extrabold sm:text-3xl">{p.extrasTitle}</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {p.packs.map((k, i) => {
              const Icon = i === 0 ? Wrench : Megaphone;
              return (
                <div key={k.name} className="card flex flex-col p-8">
                  <div className="flex items-start justify-between gap-3">
                    <span className={`grid size-12 place-items-center rounded-2xl text-white ${i === 0 ? "bg-gradient-to-br from-sun-400 to-sun-500" : "bg-gradient-to-br from-brand-600 to-magenta-500"}`}>
                      <Icon className="size-6" />
                    </span>
                    <span className="chip bg-mist text-xs font-semibold text-black/55">{p.optional}</span>
                  </div>
                  <h4 className="mt-5 text-xl font-bold">{k.name}</h4>
                  <p className="mt-1 text-black/60">{k.d}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {k.list.map((x) => (
                      <li key={x} className="flex gap-2"><Plus className="size-4 shrink-0 text-brand-600" />{x}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <span className="font-display font-extrabold text-brand-700">{k.price}</span>
                    <Link href={lp(lang, "/contacto")} className="btn bg-ink px-5 py-2.5 text-sm text-white hover:bg-black">{p.ask} <ArrowRight className="size-4" /></Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-black/40">{p.note}</p>
      </section>

      <section className="container-x max-w-3xl">
        <SectionTitle eyebrow={t.doubts} title={t.faqTitle} center />
        <Faq items={faq} />
      </section>

      <section className="container-x py-16">
        <div className="rounded-[2rem] ring-1 ring-black/5 p-8">
          <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-black/45">{t.guides}</h2>
          <div className="flex flex-wrap gap-2">
            {landingsFor(lang).filter((l) => l.kind === "negocio").map((l) => (
              <Link key={l.slug} href={lp(lang, `/${l.esSlug}`)} className="chip bg-mist py-2 text-sm hover:bg-brand-50 hover:text-brand-700">{l.h1}</Link>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link href={lp(lang, "/registro-de-vendedor")} className="btn-primary px-8 py-4 text-base">{t.apply} <ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </>
  );
}
