import type { Post } from "../types";
import { IMG } from "./catalog";

export const posts: Post[] = [
  {
    slug: "subir-al-teide-en-moto-guia",
    title: "Subir al Teide en moto: rutas, requisitos y consejos",
    excerpt: "Todo lo que necesitas saber para subir al Parque Nacional del Teide sobre dos ruedas: carreteras, carnet y mejor hora.",
    date: "2026-11-18",
    image: IMG.teide,
    readingMinutes: 6,
    category: "Experiencias",
    related: ["tour-guiado-en-moto-al-teide-la-experiencia-definitiva-en-tenerife", "alquiler-de-moto-voge-525-dsx-en-tenerife"],
    body: [
      { p: "El Teide tiene cuatro carreteras de acceso y todas son una delicia en moto. La más popular desde el sur sube por Vilaflor, el pueblo más alto de España, entre pinos canarios." },
      { h: "Qué carretera elegir", p: "Desde Costa Adeje, la TF-51 por Vilaflor es la más directa. Desde el norte, la TF-21 por La Orotava tiene vistas al valle y suele estar más fresca. Para bajar, la TF-38 hacia Chío es amplia y muy panorámica." },
      { h: "Carnet y requisitos", p: "Para una moto de media cilindrada necesitas el A2. Las empresas de alquiler suelen pedir 21 años y dos de experiencia." },
      { h: "Mejor hora", p: "Sal temprano. Antes de las 10:00 hay menos tráfico y la luz es mejor para las fotos en Roques de García." },
    ],
  },
  {
    slug: "guachinches-tenerife-que-son",
    title: "Guachinches en Tenerife: qué son y cómo elegir uno",
    excerpt: "Vino de cosecha, comida casera y precios de antes. Así funcionan los guachinches del norte de Tenerife.",
    date: "2026-11-05",
    image: IMG.groupDinner,
    readingMinutes: 4,
    category: "Gastro",
    related: ["comida-guachinche-para-cuatro-la-orotava"],
    body: [
      { p: "Un guachinche es una casa o bodega donde el productor vende su vino acompañado de unos pocos platos caseros. Nacieron en el norte de la isla y hoy son parte de la cultura tinerfeña." },
      { h: "Qué pedir", p: "Carne de cabra, costillas con papas y piña, queso asado con mojo y, por supuesto, el vino de la casa." },
      { h: "Dónde encontrarlos", p: "La Orotava, Tacoronte, La Matanza y La Victoria concentran los más conocidos." },
    ],
  },
  {
    slug: "ver-delfines-en-tenerife",
    title: "Ver delfines y ballenas en Tenerife: cuándo y dónde",
    excerpt: "Los Gigantes es uno de los mejores lugares de Europa para ver cetáceos. Te contamos cómo elegir barco.",
    date: "2026-10-22",
    image: IMG.costaSur,
    readingMinutes: 5,
    category: "Experiencias",
    related: ["avistamiento-delfines-ballenas-los-gigantes"],
    body: [
      { p: "Entre Tenerife y La Gomera vive todo el año una población de calderones tropicales y delfines mulares. Por eso se pueden ver casi a diario." },
      { h: "Barcos con distintivo azul", p: "Elige empresas con la bandera azul de avistamiento responsable: respetan distancias y tiempos." },
      { h: "Mejor época", p: "Cualquier mes. El mar suele estar más tranquilo por la mañana." },
    ],
  },
  {
    slug: "como-atraer-clientes-temporada-baja-tenerife",
    title: "Cómo atraer clientes en temporada baja si tienes un negocio en Tenerife",
    excerpt: "Ideas prácticas para restaurantes, spas y actividades que quieren llenar los meses flojos.",
    date: "2026-10-08",
    image: IMG.restaurant,
    readingMinutes: 5,
    category: "Para negocios",
    body: [
      { p: "Mayo, junio y octubre suelen ser más tranquilos en el sur. Son buenos meses para captar clientes residentes." },
      { h: "Ofertas para locales", p: "Un menú entre semana o un masaje a precio de residente atrae a gente que vuelve todo el año." },
      { h: "Mide lo que funciona", p: "Con un bono sabes exactamente cuántos clientes vinieron por la promoción. En el panel de Vengapass lo ves en tiempo real." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
