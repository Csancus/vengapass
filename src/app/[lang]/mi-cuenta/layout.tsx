import type { Metadata } from "next";
import { logout } from "@/app/actions/auth";
import { AccountTabs } from "./tabs";
import { requireRole } from "@/lib/auth";
import type { Lang } from "@/lib/i18n/config";
import { privateMeta } from "@/lib/i18n/private-meta";
import { lp } from "@/lib/i18n/paths";

const T = {
  es: { title: "Mi cuenta", hi: "Hola,", logout: "Cerrar sesión" },
  en: { title: "My account", hi: "Hello,", logout: "Log out" },
  fr: { title: "Mon compte", hi: "Bonjour,", logout: "Se déconnecter" },
  de: { title: "Mein Konto", hi: "Hallo,", logout: "Abmelden" },
  it: { title: "Il mio account", hi: "Ciao,", logout: "Esci" },
  ru: { title: "Мой аккаунт", hi: "Здравствуйте,", logout: "Выйти" },
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]/mi-cuenta">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return privateMeta("account", lang, { robots: { index: false } });
}

export default async function AccountLayout({ children, params }: LayoutProps<"/[lang]/mi-cuenta">) {
  const lang = (await params).lang as Lang;
  const t = T[lang];
  const user = await requireRole(["cliente", "admin", "editor", "colaborador", "empleado"], lp(lang, "/mi-cuenta"));
  return (
    <div className="container-x py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-black/50">{t.hi}</p>
          <h1 className="text-3xl font-extrabold">{user.name}</h1>
        </div>
        <form action={logout}><button className="btn-ghost btn-sm">{t.logout}</button></form>
      </div>
      <AccountTabs />
      <div className="mt-8">{children}</div>
    </div>
  );
}
