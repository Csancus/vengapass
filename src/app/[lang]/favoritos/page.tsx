import { clip } from "@/lib/seo";
import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/paths";
import { live } from "@/lib/queries";
import { FavoritesList } from "./list";

const T = {
  es: { title: "Mis favoritos", sub: "Las ofertas que has guardado con el corazón. Se guardan en este navegador; al iniciar sesión las tendrás en todos tus dispositivos." },
  en: { title: "My favourites", sub: "The deals you saved with the heart. They are kept in this browser; once you log in you will have them on all your devices." },
  fr: { title: "Mes favoris", sub: "Les offres que vous avez enregistrées avec le cœur. Elles sont conservées dans ce navigateur ; une fois connecté, vous les retrouverez sur tous vos appareils." },
  de: { title: "Meine Favoriten", sub: "Die Angebote, die Sie mit dem Herz gespeichert haben. Sie bleiben in diesem Browser gespeichert; nach der Anmeldung haben Sie sie auf all Ihren Geräten." },
  it: { title: "I miei preferiti", sub: "Le offerte che hai salvato con il cuore. Restano salvate in questo browser; quando accedi le ritrovi su tutti i tuoi dispositivi." },
  ru: { title: "Избранное", sub: "Предложения, которые вы отметили сердечком. Они хранятся в этом браузере; после входа в аккаунт они будут доступны на всех ваших устройствах." },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/favoritos">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, description: clip(T[lang].sub), robots: { index: false }, alternates: alternates(lang, "/favoritos") };
}

export default async function Favorites({ params }: PageProps<"/[lang]/favoritos">) {
  const lang = (await params).lang as Lang;
  return (
    <section className="container-x py-12">
      <h1 className="text-4xl font-extrabold">{T[lang].title}</h1>
      <p className="mt-2 max-w-2xl text-black/60">{T[lang].sub}</p>
      <div className="mt-8">
        <FavoritesList offers={live(lang)} lang={lang} />
      </div>
    </section>
  );
}
