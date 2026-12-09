import { IMG } from "../data/catalog";
import type { BlogPost } from "./types";

// Seed articles for the blog engine (preview memory store / first Supabase import).
// ES and EN versions of one article share `group` (hreflang).

const MOTO_TEIDE = "tour-guiado-en-moto-al-teide-la-experiencia-definitiva-en-tenerife";
const MOTO_ANAGA = "tour-guiado-en-moto-por-anaga-bosques-miradores-y-carreteras-unicas";
const MOTO_SUR = "tour-guiado-en-moto-por-la-costa-sur-de-tenerife-acantilados-los-gigantes-y-carreteras-panoramicas";
const MOTO_ICOD = "tour-guiado-en-moto-a-icod-de-los-vinos-y-garachico-la-ruta-mas-autentica-de-tenerife";
const VOGE_525 = "alquiler-de-moto-voge-525-dsx-en-tenerife";

const ts = (d: string) => `${d}T09:00:00.000Z`;

type Seed = Omit<BlogPost, "createdAt" | "updatedAt" | "status" | "author">;

const es = (p: Seed): BlogPost => ({ ...p, status: "publicado", author: "Equipo Vengapass", createdAt: ts(p.publishedAt), updatedAt: ts(p.publishedAt) });
const en = (p: Seed): BlogPost => ({ ...p, status: "publicado", author: "Vengapass team", createdAt: ts(p.publishedAt), updatedAt: ts(p.publishedAt) });

export const seedPosts: BlogPost[] = [
  // ───────────────────────── A) migrated posts ─────────────────────────
  es({
    id: "post-teide-moto-es",
    group: "g-teide-moto",
    lang: "es",
    slug: "subir-al-teide-en-moto-guia",
    title: "Subir al Teide en moto: rutas, requisitos y consejos",
    metaTitle: "Subir al Teide en moto: rutas, carnet y consejos",
    metaDescription: "Las cuatro carreteras para subir al Teide en moto, qué carnet necesitas, a qué hora salir y qué llevar para ir cómodo. Guía práctica escrita por locales.",
    excerpt: "Todo lo que necesitas saber para subir al Parque Nacional del Teide sobre dos ruedas: carreteras, carnet y mejor hora.",
    coverUrl: IMG.teide,
    coverAlt: "Carretera de montaña entre coladas de lava en el Parque Nacional del Teide",
    category: "Experiencias",
    tags: ["Teide", "moto", "rutas"],
    publishedAt: "2026-11-18",
    relatedOffers: [MOTO_TEIDE, VOGE_525],
    html: `<p>El Teide tiene cuatro carreteras de acceso y todas son una delicia en moto. La más popular desde el sur sube por Vilaflor, el pueblo más alto de España, entre pinos canarios.</p>
<h2>Qué carretera elegir</h2>
<p>Desde Costa Adeje, la TF-51 por Vilaflor es la más directa. Desde el norte, la TF-21 por La Orotava tiene vistas al valle y suele estar más fresca. Para bajar, la TF-38 hacia Chío es amplia y muy panorámica.</p>
<p>La cuarta opción es la TF-24, que sube desde La Laguna por la dorsal de La Esperanza. Es larga, con poco tráfico y bosque a ambos lados. Si haces la ruta completa, puedes subir por un lado y bajar por otro sin repetir ni un kilómetro.</p>
<h2>Carnet y requisitos</h2>
<p>Para una moto de media cilindrada necesitas el A2. Las empresas de alquiler suelen pedir 21 años y dos de experiencia. Comprueba las condiciones exactas antes de reservar.</p>
<h2>Mejor hora</h2>
<p>Sal temprano. Antes de las 10:00 hay menos tráfico y la luz es mejor para las fotos en Roques de García.</p>
<h2>Qué llevar</h2>
<p>Arriba hace bastante más frío que en la costa. Lleva una capa de abrigo bajo la chaqueta, guantes de verdad y el depósito lleno: dentro del parque no hay gasolineras.</p>
<div data-block="offer-card" data-slug="${MOTO_TEIDE}"></div>`,
  }),
  en({
    id: "post-teide-moto-en",
    group: "g-teide-moto",
    lang: "en",
    slug: "ride-motorbike-to-teide-guide",
    title: "Riding a Motorbike up Teide: Routes, Rules and Tips",
    metaTitle: "Riding a motorbike up Teide: routes, licence and tips",
    metaDescription: "The four roads up to Teide by motorbike, which licence you need, when to set off and what to pack to stay comfortable. A practical guide written by locals.",
    excerpt: "Everything you need to know to ride up to Teide National Park on two wheels: roads, licence and the best time to go.",
    coverUrl: IMG.teide,
    coverAlt: "Mountain road between lava fields in Teide National Park",
    category: "Experiences",
    tags: ["Teide", "motorbike", "routes"],
    publishedAt: "2026-11-18",
    relatedOffers: [MOTO_TEIDE, VOGE_525],
    html: `<p>Teide has four access roads and all of them are a pleasure on a motorbike. The most popular one from the south goes up through Vilaflor, the highest village in Spain, among Canary pines.</p>
<h2>Which road to choose</h2>
<p>From Costa Adeje, the TF-51 through Vilaflor is the most direct. From the north, the TF-21 through La Orotava has views over the valley and is usually cooler. For the way down, the TF-38 towards Chío is wide and very scenic.</p>
<p>The fourth option is the TF-24, which climbs from La Laguna along the La Esperanza ridge. It is long, quiet and lined with forest. If you plan a loop, you can go up one road and come down another without repeating a single kilometre.</p>
<h2>Licence and requirements</h2>
<p>For a mid-size motorbike you need an A2 licence. Rental companies usually ask for age 21 and two years of experience. Check the exact conditions before you book.</p>
<h2>Best time</h2>
<p>Leave early. Before 10:00 there is less traffic and the light is better for photos at Roques de García.</p>
<h2>What to pack</h2>
<p>It is much colder up there than on the coast. Wear a warm layer under your jacket, proper gloves, and fill the tank before you go: there are no petrol stations inside the park.</p>
<div data-block="offer-card" data-slug="${MOTO_TEIDE}"></div>`,
  }),
  es({
    id: "post-guachinches-es",
    group: "g-guachinches",
    lang: "es",
    slug: "guachinches-tenerife-que-son",
    title: "Guachinches en Tenerife: qué son y cómo elegir uno",
    metaTitle: "Guachinches en Tenerife: qué son y cómo elegir uno",
    metaDescription: "Qué es un guachinche, qué pedir, en qué pueblos del norte de Tenerife hay más y cómo distinguir uno tradicional. Vino de cosecha y comida casera canaria.",
    excerpt: "Vino de cosecha, comida casera y precios de antes. Así funcionan los guachinches del norte de Tenerife.",
    coverUrl: IMG.groupDinner,
    coverAlt: "Mesa compartida con platos caseros y vino en una comida en grupo",
    category: "Gastro",
    tags: ["guachinches", "La Orotava", "vino"],
    publishedAt: "2026-11-05",
    relatedOffers: ["comida-guachinche-para-cuatro-la-orotava"],
    html: `<p>Un guachinche es una casa o bodega donde el productor vende su vino acompañado de unos pocos platos caseros. Nacieron en el norte de la isla y hoy son parte de la cultura tinerfeña.</p>
<h2>Qué pedir</h2>
<p>Carne de cabra, costillas con papas y piña, queso asado con mojo y, por supuesto, el vino de la casa.</p>
<h2>Dónde encontrarlos</h2>
<p>La Orotava, Tacoronte, La Matanza y La Victoria concentran los más conocidos.</p>
<h2>Cómo reconocer uno tradicional</h2>
<p>La carta es corta y cambia según lo que haya. El vino es el del propio productor. Muchos abren solo unos días a la semana o unos meses al año, así que llama antes o consulta si está abierto.</p>
<p>Si vas en coche, decide antes quién conduce. Las carreteras del norte tienen muchas curvas y el vino de cosecha entra fácil.</p>
<div data-block="offer-grid" data-category="restaurantes" data-zone="la-orotava" data-limit="3"></div>`,
  }),
  en({
    id: "post-guachinches-en",
    group: "g-guachinches",
    lang: "en",
    slug: "guachinches-tenerife-what-are-they",
    title: "Guachinches in Tenerife: What They Are and How to Pick One",
    metaTitle: "Guachinches in Tenerife: what they are and how to pick one",
    metaDescription: "What a guachinche is, what to order, which northern Tenerife towns have the most and how to spot a traditional one. House wine and Canarian home cooking.",
    excerpt: "Harvest wine, home cooking and old-time prices. This is how the guachinches of northern Tenerife work.",
    coverUrl: IMG.groupDinner,
    coverAlt: "Shared table with home-cooked dishes and wine at a group lunch",
    category: "Food and drink",
    tags: ["guachinches", "La Orotava", "wine"],
    publishedAt: "2026-11-05",
    relatedOffers: ["comida-guachinche-para-cuatro-la-orotava"],
    html: `<p>A guachinche is a house or winery where the grower sells their wine with a few home-cooked dishes. They started in the north of the island and are now part of Tenerife culture.</p>
<h2>What to order</h2>
<p>Goat meat, ribs with potatoes and corn on the cob, grilled cheese with mojo and, of course, the house wine.</p>
<h2>Where to find them</h2>
<p>La Orotava, Tacoronte, La Matanza and La Victoria have the best known ones.</p>
<h2>How to spot a traditional one</h2>
<p>The menu is short and changes with what is available. The wine is the grower's own. Many open only a few days a week or a few months a year, so ring ahead or check that it is open.</p>
<p>If you are driving, agree on a driver first. The northern roads are full of bends and the harvest wine goes down easily.</p>
<div data-block="offer-grid" data-category="restaurantes" data-zone="la-orotava" data-limit="3"></div>`,
  }),
  es({
    id: "post-delfines-es",
    group: "g-delfines",
    lang: "es",
    slug: "ver-delfines-en-tenerife",
    title: "Ver delfines y ballenas en Tenerife: cuándo y dónde",
    metaTitle: "Ver delfines y ballenas en Tenerife: cuándo y dónde",
    metaDescription: "Dónde ver delfines y calderones en Tenerife, desde qué puertos salen los barcos, cuál es la mejor época y cómo elegir una empresa de avistamiento responsable.",
    excerpt: "Los Gigantes es uno de los mejores lugares de Europa para ver cetáceos. Te contamos cómo elegir barco.",
    coverUrl: IMG.costaSur,
    coverAlt: "Costa del suroeste de Tenerife con el mar abierto hacia La Gomera",
    category: "Experiencias",
    tags: ["delfines", "Los Gigantes", "barco"],
    publishedAt: "2026-10-22",
    relatedOffers: ["avistamiento-delfines-ballenas-los-gigantes", MOTO_SUR],
    html: `<p>Entre Tenerife y La Gomera vive todo el año una población de calderones tropicales y delfines mulares. Por eso se pueden ver casi a diario.</p>
<h2>Desde dónde salen los barcos</h2>
<p>Los puertos más usados son Los Gigantes, Puerto Colón en Costa Adeje y Los Cristianos. Desde Los Gigantes llegas antes a la zona donde suelen estar los calderones y, de paso, ves los acantilados desde el mar.</p>
<h2>Barcos con distintivo azul</h2>
<p>Elige empresas con la bandera azul de avistamiento responsable: respetan distancias y tiempos.</p>
<h2>Mejor época</h2>
<p>Cualquier mes. El mar suele estar más tranquilo por la mañana.</p>
<h2>Consejos prácticos</h2>
<p>Lleva protector solar, gorra y algo de abrigo para la vuelta. Si te mareas, toma algo antes de subir y busca sitio en la parte central del barco. Las salidas pueden cancelarse por mal estado del mar, así que deja un día libre de margen.</p>
<div data-block="offer-card" data-slug="avistamiento-delfines-ballenas-los-gigantes"></div>`,
  }),
  en({
    id: "post-delfines-en",
    group: "g-delfines",
    lang: "en",
    slug: "whale-and-dolphin-watching-tenerife",
    title: "Dolphin and Whale Watching in Tenerife: When and Where",
    metaTitle: "Whale and dolphin watching in Tenerife: when and where",
    metaDescription: "Where to see dolphins and pilot whales in Tenerife, which harbours the boats leave from, the best time of year and how to choose a responsible operator.",
    excerpt: "Los Gigantes is one of the best places in Europe to see cetaceans. Here is how to choose a boat.",
    coverUrl: IMG.costaSur,
    coverAlt: "South-west coast of Tenerife with open sea towards La Gomera",
    category: "Experiences",
    tags: ["dolphins", "Los Gigantes", "boat trips"],
    publishedAt: "2026-10-22",
    relatedOffers: ["avistamiento-delfines-ballenas-los-gigantes", MOTO_SUR],
    html: `<p>Between Tenerife and La Gomera, a population of short-finned pilot whales and bottlenose dolphins lives all year round. That is why you can see them almost every day.</p>
<h2>Where the boats leave from</h2>
<p>The main harbours are Los Gigantes, Puerto Colón in Costa Adeje and Los Cristianos. From Los Gigantes you reach the area where the pilot whales usually are sooner, and you see the cliffs from the sea on the way.</p>
<h2>Boats with the blue flag</h2>
<p>Choose companies with the blue flag for responsible whale watching. They respect distances and times.</p>
<h2>Best season</h2>
<p>Any month. The sea is usually calmer in the morning.</p>
<h2>Practical tips</h2>
<p>Bring sun cream, a cap and a light jumper for the way back. If you get seasick, take something before boarding and sit in the middle of the boat. Trips can be cancelled when the sea is rough, so keep a spare day.</p>
<div data-block="offer-card" data-slug="avistamiento-delfines-ballenas-los-gigantes"></div>`,
  }),
  es({
    id: "post-temporada-baja-es",
    group: "g-temporada-baja",
    lang: "es",
    slug: "como-atraer-clientes-temporada-baja-tenerife",
    title: "Cómo atraer clientes en temporada baja si tienes un negocio en Tenerife",
    metaTitle: "Atraer clientes en temporada baja en Tenerife",
    metaDescription: "Ideas prácticas para restaurantes, spas y empresas de actividades en Tenerife que quieren llenar los meses flojos con clientes residentes y medir resultados.",
    excerpt: "Ideas prácticas para restaurantes, spas y actividades que quieren llenar los meses flojos.",
    coverUrl: IMG.restaurant,
    coverAlt: "Comedor de restaurante con mesas preparadas antes del servicio",
    category: "Para negocios",
    tags: ["negocios", "marketing", "residentes"],
    publishedAt: "2026-10-08",
    relatedOffers: [],
    html: `<p>Mayo, junio y octubre suelen ser más tranquilos en el sur. Son buenos meses para captar clientes residentes.</p>
<h2>Ofertas para locales</h2>
<p>Un menú entre semana o un masaje a precio de residente atrae a gente que vuelve todo el año.</p>
<h2>Llena las horas flojas, no las buenas</h2>
<p>Limita la oferta a los días y franjas en los que te sobran mesas o cabinas. Así no regalas margen cuando ya estás lleno y el cliente sabe exactamente cuándo puede venir.</p>
<h2>Mide lo que funciona</h2>
<p>Con un bono sabes exactamente cuántos clientes vinieron por la promoción. En el panel de Vengapass lo ves en tiempo real.</p>
<div data-block="promo" data-image="${IMG.restaurant}" data-alt="Comedor de restaurante preparado" data-title="¿Tienes un negocio en Tenerife?" data-text="Publica tu oferta gratis y paga solo cuando vendes." data-cta-label="Registra tu negocio" data-cta-href="/registro-de-vendedor"></div>`,
  }),
  en({
    id: "post-temporada-baja-en",
    group: "g-temporada-baja",
    lang: "en",
    slug: "attract-customers-low-season-tenerife",
    title: "How to Attract Customers in Low Season in Tenerife",
    metaTitle: "Attracting customers in low season in Tenerife",
    metaDescription: "Practical ideas for restaurants, spas and activity companies in Tenerife that want to fill the quiet months with resident customers and measure the results.",
    excerpt: "Practical ideas for restaurants, spas and activities that want to fill the quiet months.",
    coverUrl: IMG.restaurant,
    coverAlt: "Restaurant dining room with tables laid before service",
    category: "For businesses",
    tags: ["businesses", "marketing", "residents"],
    publishedAt: "2026-10-08",
    relatedOffers: [],
    html: `<p>May, June and October are usually quieter in the south. They are good months to win resident customers.</p>
<h2>Offers for locals</h2>
<p>A midweek menu or a massage at a resident price attracts people who come back all year.</p>
<h2>Fill the slow hours, not the busy ones</h2>
<p>Limit the offer to the days and times when you have empty tables or treatment rooms. You do not give away margin when you are already full, and customers know exactly when they can come.</p>
<h2>Measure what works</h2>
<p>With a voucher you know exactly how many customers came because of the promotion. In the Vengapass dashboard you see it in real time.</p>
<div data-block="promo" data-image="${IMG.restaurant}" data-alt="Restaurant dining room laid for service" data-title="Run a business in Tenerife?" data-text="List your offer for free and only pay when you sell." data-cta-label="List your business" data-cta-href="/en/become-a-partner"></div>`,
  }),

  // ───────────────────────── B) new posts ─────────────────────────
  es({
    id: "post-costa-adeje-es",
    group: "g-costa-adeje",
    lang: "es",
    slug: "que-hacer-en-costa-adeje-guia",
    title: "Qué hacer en Costa Adeje: guía por zonas",
    metaTitle: "Qué hacer en Costa Adeje: guía por zonas",
    metaDescription: "La Caleta, Playa del Duque, Fañabé, Torviscas y San Eugenio: qué hay en cada parte de Costa Adeje, dónde comer, playas y excursiones. Guía práctica local.",
    excerpt: "Costa Adeje no es un solo sitio. Son varias zonas pegadas, cada una con su ambiente. Así se reparten playas, restaurantes y excursiones.",
    coverUrl: IMG.seaTerrace,
    coverAlt: "Terraza junto al mar en la costa sur de Tenerife al atardecer",
    category: "Zonas",
    tags: ["Costa Adeje", "qué hacer", "playas", "sur de Tenerife"],
    publishedAt: "2026-11-24",
    relatedOffers: ["circuito-spa-y-masaje-para-dos-costa-adeje", MOTO_TEIDE],
    html: `<p>Costa Adeje ocupa unos kilómetros de costa en el suroeste de Tenerife, entre Playa de las Américas y La Caleta. Desde fuera parece una sola zona hotelera, pero cada tramo tiene su ambiente. Saber cuál es cuál te ayuda a elegir dónde comer, dónde bañarte y desde dónde salir de excursión.</p>
<p>Todo está unido por un paseo marítimo que se puede recorrer a pie. Ir de un extremo a otro lleva más de una hora andando, así que muchos combinan paseo y taxi o guagua.</p>
<h2>La Caleta</h2>
<p>Es el extremo norte de Costa Adeje y el rincón más tranquilo. Fue un pueblo de pescadores y aún conserva una pequeña cala con barcas. Es conocida por los restaurantes de pescado junto al mar.</p>
<p>Desde aquí sale un sendero costero hacia playas menos urbanizadas, como Diego Hernández. El camino es de tierra y piedra: lleva calzado cerrado y agua.</p>
<p><a href="/tenerife/costa-adeje/la-caleta">Ver la guía de La Caleta</a></p>
<h2>Playa del Duque</h2>
<p>Arena dorada, aguas tranquilas y hoteles de categoría alta alrededor. Junto a la playa está el centro comercial Plaza del Duque, con tiendas y terrazas.</p>
<p>Es la zona más cuidada del paseo. Si buscas una cena con vistas o un spa de hotel, aquí tienes varias opciones a pocos pasos.</p>
<p><a href="/tenerife/costa-adeje/playa-del-duque">Ver la guía de Playa del Duque</a></p>
<h2>Fañabé</h2>
<p>Una playa larga con hamacas, socorristas y servicios. Tiene mucha oferta de restaurantes y bares a lo largo del paseo, para todos los presupuestos.</p>
<p>Es buena opción para familias: el baño es cómodo y lo tienes todo cerca. En temporada alta conviene llegar temprano si quieres sitio en primera fila.</p>
<p><a href="/tenerife/costa-adeje/fanabe">Ver la guía de Fañabé</a></p>
<h2>Torviscas y Puerto Colón</h2>
<p>Puerto Colón es el puerto deportivo de Costa Adeje. De aquí salen muchos barcos para ver delfines y calderones, catamaranes y motos de agua. Alrededor hay bares y restaurantes con ambiente hasta tarde.</p>
<p>La playa de Torviscas, al lado, es práctica para un baño antes o después de la excursión.</p>
<h2>San Eugenio</h2>
<p>Zona más residencial, en la parte alta, con apartamentos y centros comerciales. En San Eugenio Alto está Aqualand, un parque acuático pensado para familias.</p>
<p>Siam Park, el otro gran parque acuático del sur, queda a pocos minutos en coche. Si vas con niños, mira bien los horarios y compra la entrada antes.</p>
<p><a href="/tenerife/costa-adeje/san-eugenio">Ver la guía de San Eugenio</a></p>
<h2>Ofertas en Costa Adeje</h2>
<div data-block="offer-grid" data-category="" data-zone="costa-adeje" data-limit="3"></div>
<h2>Excursiones desde Costa Adeje</h2>
<p>Costa Adeje es buena base para moverte por la isla. El Teide queda a una hora en coche por Vilaflor. Los acantilados de Los Gigantes, a media hora hacia el norte. El Barranco del Infierno, una ruta de senderismo con acceso controlado, sale desde el casco de Adeje: hay que reservar plaza y los horarios cambian según la temporada.</p>
<ul>
<li>Para el mar: barcos desde Puerto Colón.</li>
<li>Para la montaña: el Teide por la TF-51.</li>
<li>Para un día de lluvia: spa o parques cubiertos.</li>
</ul>
<p>Más ideas en <a href="/tenerife/costa-adeje">qué hacer en Costa Adeje</a> y en <a href="/que-hacer-en-tenerife">qué hacer en Tenerife</a>.</p>
<div data-block="promo" data-image="${IMG.seaTerrace}" data-alt="Terraza con vistas al mar en Costa Adeje" data-title="Planes en el sur con descuento" data-text="Restaurantes, spa y excursiones de negocios locales. Compra el bono y paga menos." data-cta-label="Ver todas las ofertas" data-cta-href="/tienda"></div>`,
  }),
  en({
    id: "post-costa-adeje-en",
    group: "g-costa-adeje",
    lang: "en",
    slug: "things-to-do-in-costa-adeje-guide",
    title: "Things to do in Costa Adeje: an area-by-area guide",
    metaTitle: "Things to do in Costa Adeje: an area-by-area guide",
    metaDescription: "La Caleta, Playa del Duque, Fañabé, Torviscas and San Eugenio: what each part of Costa Adeje is like, where to eat, beaches and day trips. A local guide.",
    excerpt: "Costa Adeje is not one place. It is several areas joined together, each with its own feel. Here is how the beaches, restaurants and trips are spread out.",
    coverUrl: IMG.seaTerrace,
    coverAlt: "Seafront terrace on the south coast of Tenerife at sunset",
    category: "Areas",
    tags: ["Costa Adeje", "things to do", "beaches", "south Tenerife"],
    publishedAt: "2026-11-24",
    relatedOffers: ["circuito-spa-y-masaje-para-dos-costa-adeje", MOTO_TEIDE],
    html: `<p>Costa Adeje covers a few kilometres of coast in south-west Tenerife, between Playa de las Américas and La Caleta. From the outside it looks like one big resort, but each stretch has its own character. Knowing which is which helps you choose where to eat, where to swim and where to start your trips.</p>
<p>A seafront promenade links it all and you can walk it. End to end takes well over an hour on foot, so most people mix walking with a taxi or the bus.</p>
<h2>La Caleta</h2>
<p>The northern end of Costa Adeje and its quietest corner. It used to be a fishing village and still has a small cove with boats. It is known for fish restaurants right by the water.</p>
<p>A coastal path leads from here to less built-up beaches such as Diego Hernández. The path is dirt and rock, so wear proper shoes and take water.</p>
<p><a href="/en/tenerife/costa-adeje/la-caleta">Read the La Caleta guide</a></p>
<h2>Playa del Duque</h2>
<p>Golden sand, calm water and upmarket hotels all around. Next to the beach is the Plaza del Duque shopping centre, with shops and terraces.</p>
<p>It is the most polished part of the promenade. If you want dinner with a view or a hotel spa, there are several within a short walk.</p>
<p><a href="/en/tenerife/costa-adeje/playa-del-duque">Read the Playa del Duque guide</a></p>
<h2>Fañabé</h2>
<p>A long beach with sunbeds, lifeguards and facilities. The promenade is lined with restaurants and bars for every budget.</p>
<p>It works well for families: easy swimming and everything close by. In high season, arrive early if you want a front-row spot.</p>
<p><a href="/en/tenerife/costa-adeje/fanabe">Read the Fañabé guide</a></p>
<h2>Torviscas and Puerto Colón</h2>
<p>Puerto Colón is Costa Adeje's marina. Many dolphin and whale watching boats, catamarans and jet skis leave from here. Around it are bars and restaurants that stay lively until late.</p>
<p>Torviscas beach, right next door, is handy for a swim before or after your boat trip.</p>
<h2>San Eugenio</h2>
<p>A more residential area higher up, with apartments and shopping centres. Aqualand, a family water park, is in San Eugenio Alto.</p>
<p>Siam Park, the other big water park in the south, is a few minutes away by car. If you are going with children, check opening times and buy tickets in advance.</p>
<p><a href="/en/tenerife/costa-adeje/san-eugenio">Read the San Eugenio guide</a></p>
<h2>Deals in Costa Adeje</h2>
<div data-block="offer-grid" data-category="" data-zone="costa-adeje" data-limit="3"></div>
<h2>Day trips from Costa Adeje</h2>
<p>Costa Adeje is a good base for exploring the island. Teide is about an hour's drive via Vilaflor. The Los Gigantes cliffs are half an hour north. The Barranco del Infierno, a hiking trail with controlled access, starts in the old town of Adeje: you need to book a slot and times change with the season.</p>
<ul>
<li>For the sea: boats from Puerto Colón.</li>
<li>For the mountains: Teide via the TF-51.</li>
<li>For a rainy day: a spa or indoor attractions.</li>
</ul>
<p>More ideas in <a href="/en/tenerife/costa-adeje">things to do in Costa Adeje</a> and <a href="/en/things-to-do-in-tenerife">things to do in Tenerife</a>.</p>
<div data-block="promo" data-image="${IMG.seaTerrace}" data-alt="Seafront terrace in Costa Adeje" data-title="Deals in the south" data-text="Restaurants, spas and trips from local businesses. Buy the voucher and pay less." data-cta-label="See all deals" data-cta-href="/en/shop"></div>`,
  }),
  es({
    id: "post-teide-es",
    group: "g-teide",
    lang: "es",
    slug: "excursion-al-teide-guia",
    title: "Excursión al Teide: cómo subir, teleférico y permiso del pico",
    metaTitle: "Excursión al Teide: teleférico, permiso y cómo llegar",
    metaDescription: "Cómo subir al Teide: carreteras de acceso, teleférico, permiso gratuito para el pico, altitud y qué ropa llevar. Guía práctica para planificar la excursión.",
    excerpt: "El Teide se visita en coche, en guagua, en moto o con excursión guiada. Te contamos cómo funciona el teleférico, cuándo hace falta permiso y qué llevar.",
    coverUrl: IMG.teide2,
    coverAlt: "Paisaje volcánico del Parque Nacional del Teide con el pico al fondo",
    category: "Experiencias",
    tags: ["Teide", "excursiones", "teleférico", "senderismo"],
    publishedAt: "2026-11-28",
    relatedOffers: [MOTO_TEIDE, MOTO_ICOD],
    html: `<p>El Teide mide 3.715 metros y es el pico más alto de España. Está en el centro de Tenerife, dentro de un parque nacional declarado Patrimonio de la Humanidad. La mayoría de la gente lo visita en un día desde la costa.</p>
<h2>Cómo llegar</h2>
<p>Al parque se sube por cuatro carreteras:</p>
<ul>
<li><strong>TF-51</strong> desde el sur, por Vilaflor. La más directa desde Costa Adeje y Los Cristianos.</li>
<li><strong>TF-38</strong> desde el oeste, por Chío. Cómoda desde Los Gigantes y Guía de Isora.</li>
<li><strong>TF-21</strong> desde el norte, por La Orotava. La habitual desde Puerto de la Cruz.</li>
<li><strong>TF-24</strong> desde La Laguna, por La Esperanza. Larga y con muy poco tráfico.</li>
</ul>
<p>Desde el sur se tarda alrededor de una hora en coche. También hay guaguas y excursiones organizadas. Comprueba horarios antes de ir, porque cambian según la temporada.</p>
<h2>El teleférico</h2>
<p>El teleférico sube desde la base, a unos 2.350 metros, hasta la estación superior, a unos 3.555 metros. El trayecto dura pocos minutos. Arriba hay dos senderos cortos hacia miradores que no necesitan permiso.</p>
<p>El viento fuerte, el hielo o la nieve pueden cerrarlo, a veces sin aviso. Mira el estado del teleférico la misma mañana y compra la entrada con antelación en temporada alta.</p>
<h2>El permiso para el pico</h2>
<p>El último tramo hasta el cráter es un sendero corto, pero el acceso está limitado. Necesitas un permiso gratuito del Parque Nacional, que se reserva en su web con antelación. Suele agotarse con semanas de margen. Lleva el permiso y el documento de identidad: los revisan al inicio del sendero.</p>
<h2>Altitud, frío y sol</h2>
<p>A más de 3.000 metros el aire tiene menos oxígeno. Camina despacio y bebe agua. Si tienes problemas de corazón o respiratorios, consulta antes con tu médico. No es recomendable para bebés ni embarazadas.</p>
<p>Arriba puede hacer 15 o 20 grados menos que en la playa. Lleva abrigo, gorro y gafas de sol. El sol quema mucho más con la altura, aunque haga frío.</p>
<h2>Qué ver de camino</h2>
<p>Los Roques de García son la parada más fotografiada: formaciones de lava junto a la carretera, con un sendero circular sencillo. En el parque hay varios miradores señalizados donde parar sin salir de la carretera.</p>
<h2>Subir en moto</h2>
<p>Las carreteras del Teide son de las mejores de Europa para ir en moto. Si no traes la tuya, puedes alquilar o ir con una ruta guiada. Lo contamos en <a href="/blog/subir-al-teide-en-moto-guia">subir al Teide en moto</a>.</p>
<div data-block="offer-card" data-slug="${MOTO_TEIDE}"></div>
<p>Más planes en la <a href="/tenerife/teide">guía del Parque Nacional del Teide</a> y en <a href="/categoria-producto/experiencias">experiencias en Tenerife</a>.</p>`,
  }),
  en({
    id: "post-teide-en",
    group: "g-teide",
    lang: "en",
    slug: "mount-teide-visit-guide",
    title: "Visiting Mount Teide: cable car, summit permit and how to get there",
    metaTitle: "Visiting Mount Teide: cable car, permit and getting there",
    metaDescription: "How to visit Mount Teide: access roads, the cable car, the free summit permit, altitude and what to wear. A practical guide to planning your day out.",
    excerpt: "You can reach Teide by car, bus, motorbike or on a guided tour. Here is how the cable car works, when you need a permit and what to bring.",
    coverUrl: IMG.teide2,
    coverAlt: "Volcanic landscape in Teide National Park with the peak behind",
    category: "Experiences",
    tags: ["Teide", "day trips", "cable car", "hiking"],
    publishedAt: "2026-11-28",
    relatedOffers: [MOTO_TEIDE, MOTO_ICOD],
    html: `<p>Teide is 3,715 metres high, the tallest mountain in Spain. It sits in the middle of Tenerife, inside a national park that is a UNESCO World Heritage Site. Most people visit it as a day trip from the coast.</p>
<h2>Getting there</h2>
<p>Four roads lead up to the park:</p>
<ul>
<li><strong>TF-51</strong> from the south, via Vilaflor. The most direct from Costa Adeje and Los Cristianos.</li>
<li><strong>TF-38</strong> from the west, via Chío. Handy from Los Gigantes and Guía de Isora.</li>
<li><strong>TF-21</strong> from the north, via La Orotava. The usual route from Puerto de la Cruz.</li>
<li><strong>TF-24</strong> from La Laguna, via La Esperanza. Long and very quiet.</li>
</ul>
<p>From the south it is about an hour by car. There are also buses and organised tours. Check timetables before you go, as they change with the season.</p>
<h2>The cable car</h2>
<p>The cable car climbs from the base station, at around 2,350 metres, to the upper station at around 3,555 metres. The ride takes a few minutes. At the top there are two short paths to viewpoints that do not need a permit.</p>
<p>Strong wind, ice or snow can close it, sometimes at short notice. Check its status that morning and book tickets ahead in high season.</p>
<h2>The summit permit</h2>
<p>The last stretch to the crater is a short path, but access is limited. You need a free permit from the National Park, booked on its website in advance. Permits often go weeks ahead. Bring the permit and your ID: they are checked at the start of the path.</p>
<h2>Altitude, cold and sun</h2>
<p>Above 3,000 metres the air has less oxygen. Walk slowly and drink water. If you have heart or breathing problems, ask your doctor first. It is not advised for babies or pregnant women.</p>
<p>It can be 15 to 20 degrees colder than on the beach. Bring a warm jacket, a hat and sunglasses. The sun burns far more at altitude, even when it feels cold.</p>
<h2>Stops on the way</h2>
<p>Roques de García is the most photographed stop: lava formations next to the road, with an easy circular trail. The park has several signposted viewpoints where you can pull over.</p>
<h2>By motorbike</h2>
<p>The Teide roads are some of the best in Europe on two wheels. If you have not brought your own bike, you can hire one or join a guided ride. More in <a href="/en/blog/ride-motorbike-to-teide-guide">riding a motorbike up Teide</a>.</p>
<div data-block="offer-card" data-slug="${MOTO_TEIDE}"></div>
<p>More ideas in our <a href="/en/tenerife/teide">Teide National Park guide</a> and <a href="/en/category/experiencias">experiences in Tenerife</a>.</p>`,
  }),
  es({
    id: "post-spa-es",
    group: "g-spa-sur",
    lang: "es",
    slug: "spa-sur-de-tenerife-como-elegir",
    title: "Spa en el sur de Tenerife: cómo elegir circuito y masaje",
    metaTitle: "Spa en el sur de Tenerife: cómo elegir circuito y masaje",
    metaDescription: "Circuito de aguas, masaje o las dos cosas: cómo elegir un spa en el sur de Tenerife, qué llevar, cuándo ir y qué mirar si vais en pareja. Consejos prácticos.",
    excerpt: "Muchos hoteles del sur abren su spa a visitantes. Te explicamos la diferencia entre circuito y masaje, qué llevar y cuándo ir para estar más tranquilo.",
    coverUrl: IMG.spa,
    coverAlt: "Zona de relajación de un spa con toallas y luz suave",
    category: "Bienestar",
    tags: ["spa", "masajes", "Costa Adeje", "en pareja"],
    publishedAt: "2026-11-30",
    relatedOffers: ["circuito-spa-y-masaje-para-dos-costa-adeje", "masaje-piedras-calientes-60-min-puerto-de-la-cruz"],
    html: `<p>En el sur de Tenerife hay mucha oferta de spa. Una buena parte está en hoteles de Costa Adeje y Playa de las Américas, y muchos aceptan clientes que no se alojan allí. Antes de reservar conviene tener claro qué buscas.</p>
<h2>Circuito, masaje o las dos cosas</h2>
<p>El <strong>circuito</strong> es el recorrido por la zona de aguas: piscinas a distintas temperaturas, chorros, sauna, baño turco y zona de descanso. Se paga por tiempo, normalmente entre una y tres horas.</p>
<p>El <strong>masaje</strong> se hace en cabina con un terapeuta. Puede ser relajante, deportivo, con piedras calientes o con aceites. Dura entre 25 y 90 minutos.</p>
<p>Si es tu primera vez, un circuito con un masaje corto es una buena combinación. El circuito relaja los músculos y el masaje se aprovecha mejor después.</p>
<h2>Si vais en pareja</h2>
<p>Pregunta si tienen cabina doble para recibir el masaje a la vez. No todos los spas la tienen y suele ser lo primero que se llena. Para regalos, un bono permite que la otra persona elija fecha.</p>
<h2>Qué llevar</h2>
<ul>
<li>Bañador. En casi todos los circuitos es obligatorio.</li>
<li>Chanclas, si no te las dan.</li>
<li>Gorro de baño, si el spa lo pide.</li>
<li>Una botella de agua o algo para hidratarte después.</li>
</ul>
<p>Toalla y albornoz suelen estar incluidos, pero confírmalo al reservar.</p>
<h2>Cuándo ir</h2>
<p>Entre semana y por la mañana suele haber menos gente. Los fines de semana se llenan con residentes y los días nublados con turistas que no van a la playa. Si quieres tranquilidad, evita la tarde del sábado.</p>
<p>Un spa también es buen plan cuando llueve o hace viento. Tienes más ideas en <a href="/que-hacer-en-tenerife-cuando-llueve">qué hacer en Tenerife cuando llueve</a>.</p>
<h2>Antes de reservar</h2>
<p>Pregunta la edad mínima: muchos spas no admiten menores o solo en ciertas horas. Si estás embarazada o tienes problemas de tensión, avisa, porque algunas zonas de calor no son recomendables. Y llega 15 minutos antes para cambiarte con calma.</p>
<h2>Ofertas de spa y masajes</h2>
<div data-block="offer-grid" data-category="bienestar" data-zone="" data-limit="3"></div>
<p>Ver todas las <a href="/spa-tenerife">ofertas de spa en Tenerife</a>.</p>`,
  }),
  en({
    id: "post-spa-en",
    group: "g-spa-sur",
    lang: "en",
    slug: "spa-day-south-tenerife-guide",
    title: "Spa days in south Tenerife: how to choose",
    metaTitle: "Spa days in south Tenerife: how to choose",
    metaDescription: "Thermal circuit, massage or both: how to choose a spa in south Tenerife, what to bring, when to go and what to check as a couple. Practical tips.",
    excerpt: "Many hotels in the south open their spa to visitors. Here is the difference between a circuit and a massage, what to pack and when to go for a quieter visit.",
    coverUrl: IMG.spa,
    coverAlt: "Spa relaxation area with towels and soft lighting",
    category: "Wellness",
    tags: ["spa", "massage", "Costa Adeje", "couples"],
    publishedAt: "2026-11-30",
    relatedOffers: ["circuito-spa-y-masaje-para-dos-costa-adeje", "masaje-piedras-calientes-60-min-puerto-de-la-cruz"],
    html: `<p>South Tenerife has plenty of spas. Many are in hotels in Costa Adeje and Playa de las Américas, and a lot of them welcome people who are not staying there. Before you book, it helps to know what you want.</p>
<h2>Circuit, massage or both</h2>
<p>The <strong>thermal circuit</strong> is the water area: pools at different temperatures, jets, sauna, steam room and a relaxation zone. You pay by time, usually one to three hours.</p>
<p>A <strong>massage</strong> takes place in a treatment room with a therapist. It can be relaxing, sports, hot stones or aromatherapy. It lasts 25 to 90 minutes.</p>
<p>If it is your first spa day, a circuit plus a short massage works well. The circuit loosens your muscles and you get more out of the massage afterwards.</p>
<h2>As a couple</h2>
<p>Ask whether they have a double room so you can have your massages together. Not every spa has one and it is usually the first thing to book up. As a gift, a voucher lets the other person pick the date.</p>
<h2>What to bring</h2>
<ul>
<li>Swimwear. It is compulsory in almost every circuit.</li>
<li>Flip-flops, if they are not provided.</li>
<li>A swimming cap, if the spa asks for one.</li>
<li>Water, to rehydrate afterwards.</li>
</ul>
<p>Towels and robes are usually included, but check when you book.</p>
<h2>When to go</h2>
<p>Weekday mornings are usually quietest. Weekends fill up with residents, and cloudy days with visitors who are skipping the beach. For a calm visit, avoid Saturday afternoons.</p>
<p>A spa is also a good plan when it rains or the wind picks up. More ideas in <a href="/en/rainy-day-tenerife">what to do in Tenerife on a rainy day</a>.</p>
<h2>Before you book</h2>
<p>Ask about the minimum age: many spas do not allow children, or only at certain times. If you are pregnant or have blood pressure issues, say so, as some heat areas are not advised. Arrive 15 minutes early to change without rushing.</p>
<h2>Spa and massage deals</h2>
<div data-block="offer-grid" data-category="bienestar" data-zone="" data-limit="3"></div>
<p>See all <a href="/en/spa-deals-tenerife">spa deals in Tenerife</a>.</p>`,
  }),
  es({
    id: "post-invierno-es",
    group: "g-invierno",
    lang: "es",
    slug: "que-hacer-en-tenerife-en-invierno",
    title: "Qué hacer en Tenerife en invierno (diciembre a febrero)",
    metaTitle: "Qué hacer en Tenerife en invierno: diciembre a febrero",
    metaDescription: "Tiempo en el norte y el sur, nieve en el Teide, Navidad, Reyes y Carnaval: qué hacer en Tenerife de diciembre a febrero y qué meter en la maleta.",
    excerpt: "En invierno el sur sigue soleado, el norte está verde y el Teide a veces se cubre de nieve. Así aprovechas la isla de diciembre a febrero.",
    coverUrl: IMG.teidePoster,
    coverAlt: "Vista del Teide desde la carretera en un día despejado",
    category: "Qué hacer",
    tags: ["invierno", "Navidad", "Carnaval", "qué hacer"],
    publishedAt: "2026-12-01",
    relatedOffers: [MOTO_ANAGA, "avistamiento-delfines-ballenas-los-gigantes"],
    html: `<p>El invierno es temporada alta en Tenerife. Mientras en el resto de Europa hace frío, aquí se puede ir a la playa casi todos los días. Aun así, la isla cambia mucho de una zona a otra y conviene saberlo antes de planificar.</p>
<h2>El tiempo en invierno: sur y norte</h2>
<p>El <strong>sur</strong> (Costa Adeje, Los Cristianos, Las Américas) es más cálido y seco. Por el día suele hacer más de 20 grados y llueve poco.</p>
<p>El <strong>norte</strong> (Puerto de la Cruz, La Orotava, La Laguna) es más fresco y húmedo. Hay más nubes y algún día de lluvia, pero por eso está tan verde.</p>
<p>El mar ronda los 19 o 20 grados. Para mucha gente es agua buena para bañarse; para otros, fresca. Por la noche refresca: lleva siempre una chaqueta.</p>
<h2>Nieve en el Teide</h2>
<p>Algunos inviernos nieva en las cumbres. Ver el Teide blanco desde la playa es una imagen típica de enero y febrero. Cuando hay nieve o hielo, las carreteras de acceso pueden cerrarse y el teleférico parar. Consulta el estado de las carreteras antes de subir y lleva ropa de abrigo de verdad.</p>
<h2>Navidad y Reyes</h2>
<p>En diciembre los pueblos se llenan de luces y belenes. En La Laguna y Santa Cruz hay mercadillos navideños y ambiente en las calles.</p>
<p>La noche del 5 de enero se celebra la cabalgata de Reyes en muchos municipios, y el 6 es festivo. Es una fiesta muy familiar. Si buscas un detalle para esas fechas, mira las <a href="/regalo-navidad-tenerife">ideas de regalo de Navidad en Tenerife</a>.</p>
<h2>Carnaval de Santa Cruz</h2>
<p>El Carnaval de Santa Cruz de Tenerife es uno de los más grandes del mundo. Se celebra en febrero o principios de marzo; las fechas cambian cada año según el calendario. Hay concursos, cabalgatas y fiesta en la calle durante varios días. Si coincides, reserva alojamiento y transporte con tiempo.</p>
<h2>Planes que funcionan en invierno</h2>
<ul>
<li><strong>Ver cetáceos.</strong> Los delfines y calderones están todo el año. El mar suele estar más tranquilo por la mañana.</li>
<li><strong>Senderismo.</strong> Anaga y el Teide son más agradables sin el calor del verano. Comprueba el tiempo antes de salir.</li>
<li><strong>Rutas en moto.</strong> Con días despejados, las carreteras del norte y de Anaga son espectaculares.</li>
<li><strong>Spa y gastronomía.</strong> Para los días nublados, un circuito de aguas o una comida larga en el norte.</li>
</ul>
<div data-block="offer-card" data-slug="avistamiento-delfines-ballenas-los-gigantes"></div>
<h2>Si llueve</h2>
<p>Cuando llueve en el norte, muchas veces el sur sigue soleado. Merece la pena mirar el tiempo por zonas y moverse. Tienes más ideas en <a href="/que-hacer-en-tenerife-cuando-llueve">qué hacer en Tenerife cuando llueve</a>.</p>
<h2>Qué meter en la maleta</h2>
<p>Ropa de verano para el día, una chaqueta para la noche, calzado cerrado para caminar y algo de abrigo si vas a subir al Teide. Y protector solar: en invierno el sol también quema.</p>`,
  }),
  en({
    id: "post-invierno-en",
    group: "g-invierno",
    lang: "en",
    slug: "things-to-do-in-tenerife-in-winter",
    title: "Things to do in Tenerife in winter",
    metaTitle: "Things to do in Tenerife in winter (December to February)",
    metaDescription: "Weather in the north and south, snow on Teide, Christmas, Three Kings and Carnival: what to do in Tenerife from December to February and what to pack.",
    excerpt: "In winter the south stays sunny, the north turns green and Teide is sometimes capped with snow. Here is how to make the most of the island from December to February.",
    coverUrl: IMG.teidePoster,
    coverAlt: "View of Teide from the road on a clear day",
    category: "Things to do",
    tags: ["winter", "Christmas", "Carnival", "things to do"],
    publishedAt: "2026-12-01",
    relatedOffers: [MOTO_ANAGA, "avistamiento-delfines-ballenas-los-gigantes"],
    html: `<p>Winter is high season in Tenerife. While the rest of Europe is cold, here you can go to the beach most days. Still, the weather changes a lot from one side of the island to the other, so it is worth knowing before you plan.</p>
<h2>Winter weather: south and north</h2>
<p>The <strong>south</strong> (Costa Adeje, Los Cristianos, Playa de las Américas) is warmer and drier. Daytime temperatures are usually above 20 degrees and it rarely rains.</p>
<p>The <strong>north</strong> (Puerto de la Cruz, La Orotava, La Laguna) is cooler and damper. There is more cloud and the odd rainy day, which is why it is so green.</p>
<p>The sea is around 19 to 20 degrees. Many people find it fine for swimming; others find it fresh. Evenings get cool, so always pack a jacket.</p>
<h2>Snow on Teide</h2>
<p>Some winters it snows on the peaks. Seeing a white Teide from the beach is a classic January and February sight. When there is snow or ice, the access roads can close and the cable car can stop. Check road conditions before you drive up and bring proper warm clothes.</p>
<h2>Christmas and Three Kings</h2>
<p>In December the towns fill with lights and nativity scenes. La Laguna and Santa Cruz have Christmas markets and a lively feel in the streets.</p>
<p>On the evening of 5 January many towns hold the Three Kings parade (cabalgata de Reyes), and the 6th is a public holiday. It is a big family occasion. If you are looking for a present for the season, see our <a href="/en/christmas-gifts-tenerife">Christmas gift ideas in Tenerife</a>.</p>
<h2>Santa Cruz Carnival</h2>
<p>The Santa Cruz de Tenerife Carnival is one of the largest in the world. It takes place in February or early March; the dates move every year with the calendar. There are contests, parades and street parties over several days. If your trip overlaps, book accommodation and transport early.</p>
<h2>Plans that work in winter</h2>
<ul>
<li><strong>Whale and dolphin watching.</strong> Pilot whales and dolphins are here all year. The sea is usually calmer in the morning.</li>
<li><strong>Hiking.</strong> Anaga and Teide are more pleasant without the summer heat. Check the forecast before you set off.</li>
<li><strong>Motorbike rides.</strong> On clear days the roads in the north and through Anaga are stunning.</li>
<li><strong>Spa and food.</strong> For cloudy days, a thermal circuit or a long lunch in the north.</li>
</ul>
<div data-block="offer-card" data-slug="avistamiento-delfines-ballenas-los-gigantes"></div>
<h2>If it rains</h2>
<p>When it rains in the north, the south is often still sunny. Check the forecast by area and be ready to move. More ideas in <a href="/en/rainy-day-tenerife">what to do in Tenerife on a rainy day</a>.</p>
<h2>What to pack</h2>
<p>Summer clothes for the day, a jacket for the evening, closed shoes for walking and something warm if you plan to go up Teide. And sun cream: the winter sun still burns.</p>`,
  }),
];
