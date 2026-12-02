import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/paths";
import { live } from "@/lib/queries";
import { FavoritesList } from "./list";

const T = {
  es: { title: "Mis favoritos", sub: "Las ofertas que has guardado con el corazón. Se guardan en este navegador; al iniciar sesión las tendrás en todos tus dispositivos." },
  en: { title: "My favourites", sub: "The deals you saved with the heart. They are kept in this browser; once you log in you will have them on all your devices." },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/favoritos">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: T[lang].title, robots: { index: false }, alternates: alternates(lang, "/favoritos") };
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
