import type { Metadata } from "next";
import { Shield, Store, ScanLine, PenSquare, User } from "lucide-react";
import { demoLogin } from "@/app/actions/auth";
import { users } from "@/lib/data/ops";
import type { Lang } from "@/lib/i18n/config";
import { alternates, lp } from "@/lib/i18n/paths";
import { supabaseEnabled } from "@/lib/supabase/server";
import type { Role } from "@/lib/types";
import { LoginForm } from "./login-form";

type Copy = { title: string; desc: string; sub: string; preview: string; tryH: string; tryP: string; enter: string; role: Record<Role, string>; what: Record<Role, string> };

const T: Record<Lang, Copy> = {
  es: {
    title: "Accede a tu cuenta",
    desc: "Accede a tu cuenta de Vengapass para ver tus bonos y pedidos, o entra en el panel de tu negocio con un enlace que te enviamos por email.",
    sub: "Entra en tu cuenta de cliente o en el panel de tu negocio.",
    preview: "Vista previa",
    tryH: "Prueba cada rol con un clic",
    tryP: "Cuentas de demostración. También puedes escribir su email a la izquierda.",
    enter: "Entrar →",
    role: { admin: "Administrador", editor: "Editor de contenido", colaborador: "Colaborador (negocio)", empleado: "Empleado del negocio", cliente: "Cliente" },
    what: {
      admin: "Solicitudes, negocios, ofertas, pedidos, pagos y SEO",
      editor: "Landings SEO, blog y moderación de ofertas",
      colaborador: "Panel del negocio: ofertas, ventas, pagos y equipo",
      empleado: "Solo validar bonos con QR o código",
      cliente: "Mis bonos con QR, pedidos y perfil",
    },
  },
  en: {
    title: "Log in to your account",
    desc: "Log in to your Vengapass account to see your vouchers and orders, or open your business dashboard with a link we email to you.",
    sub: "Log in to your customer account or your business dashboard.",
    preview: "Preview",
    tryH: "Try each role with one click",
    tryP: "Demo accounts. You can also type their email on the left.",
    enter: "Enter →",
    role: { admin: "Administrator", editor: "Content editor", colaborador: "Partner (business)", empleado: "Business staff", cliente: "Customer" },
    what: {
      admin: "Applications, businesses, deals, orders, payouts and SEO",
      editor: "SEO landings, blog and deal moderation",
      colaborador: "Business dashboard: deals, sales, payouts and team",
      empleado: "Only redeem vouchers by QR or code",
      cliente: "My vouchers with QR, orders and profile",
    },
  },
  fr: {
    title: "Connexion à votre compte",
    desc: "Connectez-vous à votre compte Vengapass pour retrouver vos bons et commandes, ou ouvrez l’espace de votre établissement via un lien reçu par e-mail.",
    sub: "Connectez-vous à votre compte client ou à l’espace de votre établissement.",
    preview: "Aperçu",
    tryH: "Testez chaque rôle en un clic",
    tryP: "Comptes de démonstration. Vous pouvez aussi saisir leur e-mail à gauche.",
    enter: "Entrer →",
    role: { admin: "Administrateur", editor: "Éditeur de contenu", colaborador: "Partenaire (établissement)", empleado: "Employé de l’établissement", cliente: "Client" },
    what: {
      admin: "Demandes, établissements, offres, commandes, paiements et SEO",
      editor: "Landing pages SEO, blog et modération des offres",
      colaborador: "Espace établissement : offres, ventes, paiements et équipe",
      empleado: "Validation des bons par QR ou code, rien de plus",
      cliente: "Mes bons avec QR, commandes et profil",
    },
  },
  de: {
    title: "In deinem Konto anmelden",
    desc: "Melde dich bei Vengapass an, um deine Gutscheine und Bestellungen zu sehen, oder öffne den Partnerbereich deines Betriebs per E-Mail-Link.",
    sub: "Melde dich in deinem Kundenkonto oder im Partnerbereich deines Betriebs an.",
    preview: "Vorschau",
    tryH: "Jede Rolle mit einem Klick testen",
    tryP: "Demo-Konten. Du kannst die E-Mail-Adresse auch links eingeben.",
    enter: "Anmelden →",
    role: { admin: "Administrator", editor: "Content-Redakteur", colaborador: "Partner (Betrieb)", empleado: "Mitarbeiter des Betriebs", cliente: "Kunde" },
    what: {
      admin: "Anfragen, Betriebe, Angebote, Bestellungen, Auszahlungen und SEO",
      editor: "SEO-Landingpages, Blog und Moderation der Angebote",
      colaborador: "Partnerbereich: Angebote, Verkäufe, Auszahlungen und Team",
      empleado: "Nur Gutscheine per QR oder Code einlösen",
      cliente: "Meine Gutscheine mit QR, Bestellungen und Profil",
    },
  },
  it: {
    title: "Accedi al tuo account",
    desc: "Accedi al tuo account Vengapass per vedere buoni e ordini, oppure apri il pannello della tua attività con un link che ti inviamo via email.",
    sub: "Entra nel tuo account cliente o nel pannello della tua attività.",
    preview: "Anteprima",
    tryH: "Prova ogni ruolo con un clic",
    tryP: "Account demo. Puoi anche inserire la loro email a sinistra.",
    enter: "Entra →",
    role: { admin: "Amministratore", editor: "Editor dei contenuti", colaborador: "Partner (attività)", empleado: "Dipendente dell'attività", cliente: "Cliente" },
    what: {
      admin: "Richieste, attività, offerte, ordini, pagamenti e SEO",
      editor: "Landing page SEO, blog e moderazione delle offerte",
      colaborador: "Pannello dell'attività: offerte, vendite, pagamenti e team",
      empleado: "Solo convalida dei buoni con QR o codice",
      cliente: "I miei buoni con QR, ordini e profilo",
    },
  },
  ru: {
    title: "Вход в аккаунт",
    desc: "Войдите в аккаунт Vengapass, чтобы увидеть свои купоны и заказы, или откройте панель заведения по ссылке, которую мы пришлём на e-mail.",
    sub: "Войдите в свой аккаунт клиента или в панель управления заведением.",
    preview: "Предпросмотр",
    tryH: "Попробуйте каждую роль в один клик",
    tryP: "Демо-аккаунты. Можно также ввести их адрес эл. почты слева.",
    enter: "Войти →",
    role: { admin: "Администратор", editor: "Редактор контента", colaborador: "Партнёр (заведение)", empleado: "Сотрудник заведения", cliente: "Клиент" },
    what: {
      admin: "Заявки, заведения, предложения, заказы, выплаты и SEO",
      editor: "SEO-лендинги, блог и модерация предложений",
      colaborador: "Панель заведения: предложения, продажи, выплаты и команда",
      empleado: "Только погашение купонов по QR-коду или коду",
      cliente: "Мои купоны с QR-кодом, заказы и профиль",
    },
  },
};

const ICON = { admin: Shield, editor: PenSquare, colaborador: Store, empleado: ScanLine, cliente: User };

export async function generateMetadata({ params }: PageProps<"/[lang]/acceder">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, description: T[lang].desc, robots: { index: false }, alternates: alternates(lang, "/acceder") };
}

export default async function Login({ params, searchParams }: PageProps<"/[lang]/acceder">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "";
  // Demo accounts only while the database is not connected (with Supabase the demo cookie is ignored by getUser).
  const showDemo = !supabaseEnabled;
  return (
    <section className="bg-grain">
      <div className="container-x grid gap-10 py-12 lg:grid-cols-2 lg:py-20">
        <div className="card mx-auto w-full max-w-md p-8">
          <h1 className="text-3xl font-extrabold">{t.title}</h1>
          <h2 className="mt-1 font-sans text-sm font-normal tracking-normal text-black/55">{t.sub}</h2>
          <LoginForm next={next} linkError={sp.error === "link"} />
        </div>
        {showDemo && (
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-magenta-500">{t.preview}</p>
            <h2 className="mt-2 text-3xl font-extrabold">{t.tryH}</h2>
            <p className="mt-2 text-black/60">{t.tryP}</p>
            <div className="mt-6 space-y-3">
              {users.filter((u) => u.id !== "u-owner").map((u) => {
                const Icon = ICON[u.role];
                return (
                  <form key={u.id} action={demoLogin}>
                    <input type="hidden" name="userId" value={u.id} />
                    <input type="hidden" name="next" value={next || (u.role === "cliente" && lang !== "es" ? lp(lang, "/mi-cuenta") : "")} />
                    <button className="group flex w-full items-center gap-4 rounded-3xl bg-white p-4 text-left shadow-card ring-1 ring-black/5 transition hover:shadow-lift hover:ring-brand-300">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-magenta-500 text-white">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display font-bold">{t.role[u.role]}</span>
                        <span className="block truncate text-xs text-black/50">
                          {u.email} · {t.what[u.role]}
                        </span>
                      </span>
                      <span className="text-sm font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100">{t.enter}</span>
                    </button>
                  </form>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
