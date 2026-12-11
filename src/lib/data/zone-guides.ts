import { LANGS, fallbackChain, type Lang } from "../i18n/config";
import type { ZoneGuidesT } from "../i18n/overlay-types";
import type { LatLng } from "./geo";
import { IMG } from "./catalog";
import { guides as guidesFr } from "./fr/zone-guides";
import { guides as guidesDe } from "./de/zone-guides";
import { guides as guidesIt } from "./it/zone-guides";
import { guides as guidesRu } from "./ru/zone-guides";

/**
 * Editorial guide text for zone pages (/tenerife/[zona]) and district pages
 * (/tenerife/[zona]/[distrito]). Plain facts only: geography, how to get there,
 * what the area is known for. No invented businesses, prices or ratings.
 * Links use canonical Spanish paths (lp() localizes them).
 */
export interface GuideSection {
  h: string;
  p: string[];
  links?: { href: string; label: string }[];
}

export interface ZoneGuide {
  metaTitle: string;
  metaDesc: string;
  lead: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
}

export interface District {
  slug: string;
  zone: string; // parent zone slug
  name: string;
  image: string;
  center?: LatLng;
  /** Spanish and English inline; other languages come from src/lib/data/<lang>/zone-guides.ts. */
  guide: { es: ZoneGuide & { h1: string }; en: ZoneGuide & { h1: string } };
}

export const zoneGuides: Record<string, { es: ZoneGuide; en: ZoneGuide }> = {
  "costa-adeje": {
    es: {
      metaTitle: "Qué hacer en Costa Adeje: planes, playas y restaurantes",
      metaDesc: "Qué hacer en Costa Adeje: playas, barcos desde Puerto Colón, Siam Park, spa y dónde comer. Guía por zonas: La Caleta, El Duque, Fañabé y San Eugenio.",
      lead: "Costa Adeje es la parte más tranquila y cuidada del sur. Playas con arena, paseo marítimo de punta a punta y casi todas las excursiones al mar salen de aquí.",
      sections: [
        {
          h: "Qué hacer en Costa Adeje",
          p: [
            "El paseo marítimo une La Caleta, Playa del Duque, Fañabé, Torviscas y Puerto Colón. Se recorre a pie en una mañana y hay sitio para bañarse en cada tramo.",
            "Desde Puerto Colón salen barcos para ver delfines y calderones, catamaranes y salidas de pesca. Siam Park y Aqualand están a pocos minutos en coche o en taxi.",
            "Si te apetece caminar, el Barranco del Infierno sale del casco de Adeje. El acceso es limitado y hay que reservar antes.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Actividades en Costa Adeje" },
            { href: "/tenerife/costa-adeje/bienestar", label: "Spa en Costa Adeje" },
          ],
        },
        {
          h: "Restaurantes y dónde comer",
          p: [
            "Hay de todo: cocina canaria, pescado del día, italianos, asadores y terrazas de hotel. Los precios suben cerca de Playa del Duque y bajan un poco hacia Torviscas.",
            "Para pescado junto al mar, La Caleta es la opción clásica. Para cenar con vistas, busca terrazas orientadas a La Gomera y ve antes del atardecer.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurantes en Costa Adeje con descuento" },
            { href: "/donde-comer-en-tenerife", label: "Dónde comer en Tenerife" },
          ],
        },
        {
          h: "Costa Adeje por zonas",
          p: [
            "La Caleta es el antiguo pueblo pescador. Playa del Duque es la zona más exclusiva. Fañabé es la playa larga y familiar. San Eugenio queda junto a Puerto Colón y Aqualand.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio" },
          ],
        },
        {
          h: "Cómo llegar y moverse",
          p: [
            "Desde el aeropuerto Tenerife Sur hay unos 20 minutos en coche por la TF-1. Desde Tenerife Norte, alrededor de una hora.",
            "Las guaguas de TITSA conectan Costa Adeje con Los Cristianos, Las Américas y Santa Cruz. Dentro de la zona casi todo se hace a pie.",
          ],
        },
      ],
      faq: [
        { q: "¿Qué hacer en Costa Adeje con niños?", a: "Siam Park y Aqualand, la playa de Fañabé con aguas tranquilas y una salida en barco para ver delfines desde Puerto Colón." },
        { q: "¿Qué se puede hacer gratis en Costa Adeje?", a: "Pasear por el paseo marítimo de La Caleta a Puerto Colón, bañarse en sus playas y ver el atardecer frente a La Gomera." },
        { q: "¿Qué hacer en Costa Adeje de noche?", a: "Cenar en una terraza junto al mar y tomar algo en Puerto Colón. Si buscas discotecas, Las Verónicas en Playa de las Américas está a 10 minutos." },
        { q: "¿Cómo llegar a Costa Adeje desde el aeropuerto?", a: "Desde Tenerife Sur son unos 20 minutos por la TF-1, en coche, taxi o guagua de TITSA." },
      ],
    },
    en: {
      metaTitle: "Things to do in Costa Adeje: beaches, boats, restaurants",
      metaDesc: "Things to do in Costa Adeje: beaches, boat trips from Puerto Colón, Siam Park, spas and where to eat. Area guide to La Caleta, El Duque, Fañabé, San Eugenio.",
      lead: "Costa Adeje is the quieter, more polished end of the south. Sandy beaches, a promenade that runs the whole length, and most sea trips leave from here.",
      sections: [
        {
          h: "Things to do in Costa Adeje",
          p: [
            "The seafront path links La Caleta, Playa del Duque, Fañabé, Torviscas and Puerto Colón. You can walk it in a morning and stop for a swim along the way.",
            "Boats leave Puerto Colón for whale and dolphin watching, catamaran trips and fishing. Siam Park and Aqualand are a few minutes away by car or taxi.",
            "For a hike, Barranco del Infierno starts in Adeje town. Numbers are limited, so book ahead.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Activities in Costa Adeje" },
            { href: "/tenerife/costa-adeje/bienestar", label: "Spas in Costa Adeje" },
          ],
        },
        {
          h: "Restaurants and where to eat",
          p: [
            "You'll find Canarian food, fresh fish, Italian, steakhouses and hotel terraces. Prices are highest around Playa del Duque and ease off towards Torviscas.",
            "For fish by the water, La Caleta is the classic choice. For dinner with a view, pick a terrace facing La Gomera and get there before sunset.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Costa Adeje restaurant deals" },
            { href: "/donde-comer-en-tenerife", label: "Where to eat in Tenerife" },
          ],
        },
        {
          h: "Costa Adeje area by area",
          p: [
            "La Caleta is the old fishing village. Playa del Duque is the upmarket end. Fañabé is the long family beach. San Eugenio sits next to Puerto Colón and Aqualand.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio" },
          ],
        },
        {
          h: "Getting there and around",
          p: [
            "Tenerife South airport is about 20 minutes away on the TF-1. From Tenerife North it's roughly an hour.",
            "TITSA buses link Costa Adeje with Los Cristianos, Las Américas and Santa Cruz. Within the resort, walking is easiest.",
          ],
        },
      ],
      faq: [
        { q: "What is there to do in Costa Adeje with kids?", a: "Siam Park and Aqualand, the calm water at Fañabé beach, and a dolphin-watching boat from Puerto Colón." },
        { q: "What can you do for free in Costa Adeje?", a: "Walk the promenade from La Caleta to Puerto Colón, swim at the beaches and watch the sun set behind La Gomera." },
        { q: "What is Costa Adeje like at night?", a: "Mostly dinner on a seafront terrace and drinks around Puerto Colón. For clubs, Las Verónicas in Playa de las Américas is 10 minutes away." },
        { q: "How do I get to Costa Adeje from the airport?", a: "From Tenerife South it's about 20 minutes on the TF-1 by car, taxi or TITSA bus." },
      ],
    },
  },

  "los-cristianos": {
    es: {
      metaTitle: "Qué hacer en Los Cristianos: playas, barcos y restaurantes",
      metaDesc: "Qué hacer en Los Cristianos: Playa de Las Vistas, ferry a La Gomera, barcos, buceo, Montaña de Guaza y restaurantes de pescado. Cómo llegar y consejos.",
      lead: "Los Cristianos era un pueblo de pescadores de Arona y aún se nota en el puerto. Hoy tiene dos playas de arena, un paseo animado de punta a punta y el ferry a La Gomera.",
      sections: [
        {
          h: "Playas de Los Cristianos",
          p: [
            "Playa de Las Vistas es amplia, de arena clara y con aguas tranquilas gracias a los espigones. Tiene socorristas y accesos adaptados, así que es buena para ir con niños o con movilidad reducida.",
            "La playa de Los Cristianos, junto al puerto, es más pequeña y más local. Desde la arena ves entrar y salir los barcos y el ferry.",
            "Al este del puerto la costa se vuelve de roca y empieza el camino hacia la Montaña de Guaza.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Mejores playas de Tenerife" },
            { href: "/planes-con-ninos-tenerife", label: "Planes con niños en Tenerife" },
          ],
        },
        {
          h: "Barcos, buceo y La Gomera",
          p: [
            "Del puerto salen barcos para ver calderones y delfines, que viven todo el año en el canal entre Tenerife y La Gomera. El mar suele estar más tranquilo por la mañana.",
            "Hay centros de buceo para bautismos e inmersiones. El agua es clara y en la costa sur no es raro ver tortugas.",
            "El ferry a San Sebastián de La Gomera también sale de aquí. La travesía es corta y la isla se visita bien en el día. En temporada alta compra el billete con antelación y consulta los horarios.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/experiencias", label: "Actividades en Los Cristianos" },
            { href: "/categoria-producto/experiencias", label: "Experiencias en Tenerife" },
          ],
        },
        {
          h: "Montaña de Guaza y paseos",
          p: [
            "La Montaña de Guaza es un monumento natural que se alza sobre el pueblo. Un sendero sube desde el extremo este de Los Cristianos hasta la meseta, con vistas a toda la costa sur y a La Gomera. Es empinado y sin sombra: sube temprano y lleva agua.",
            "Si prefieres llano, el paseo marítimo sigue hacia el oeste hasta Playa de las Américas y Costa Adeje. Son varios kilómetros junto al mar, con terrazas por el camino.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Rutas de senderismo en Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Qué hacer gratis en Tenerife" },
          ],
        },
        {
          h: "Restaurantes en Los Cristianos",
          p: [
            "Lo típico aquí es el pescado y el marisco cerca del puerto. En las calles de detrás del paseo hay tascas, pizzerías y cocina internacional a precios más contenidos.",
            "Por la tarde, el paseo junto al puerto es el sitio para un café viendo llegar el ferry. Y después de comer, una heladería en el paseo es casi obligatoria.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/restaurantes", label: "Restaurantes en Los Cristianos" },
            { href: "/tenerife/los-cristianos/dulces", label: "Helados y dulces en Los Cristianos" },
            { href: "/donde-comer-en-tenerife", label: "Dónde comer en Tenerife" },
          ],
        },
        {
          h: "Los Cristianos con niños",
          p: [
            "Playa de Las Vistas es de las más cómodas del sur para ir con niños: arena, agua tranquila y todo a mano. Una salida corta en barco para ver delfines suele gustar a cualquier edad.",
            "Siam Park está a unos 10 minutos en coche. Y el paseo, llano y sin coches, sirve para ir en carrito o en bici de niño.",
          ],
          links: [{ href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Qué hacer en Tenerife con niños" }],
        },
        {
          h: "Cómo llegar y moverse",
          p: [
            "Desde el aeropuerto Tenerife Sur hay unos 15 minutos por la TF-1. La estación de guaguas de TITSA tiene líneas a Santa Cruz, Costa Adeje y Los Gigantes.",
            "El centro se recorre a pie. Aparcar cerca del puerto es complicado, sobre todo a las horas del ferry: mejor dejar el coche algo más arriba y bajar andando.",
            "Mucha gente vive aquí todo el año, así que el pueblo no se apaga fuera de temporada.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "¿Qué hacer en Los Cristianos con niños?", a: "Playa de Las Vistas, una excursión en barco para ver delfines y un helado en el paseo. Siam Park está a 10 minutos en coche." },
        { q: "¿Se puede ir a La Gomera en el día desde Los Cristianos?", a: "Sí. El ferry sale del puerto de Los Cristianos y llega a San Sebastián de La Gomera. Consulta horarios antes de ir." },
        { q: "¿Qué hacer en Los Cristianos de noche?", a: "Cenar en el paseo y tomar algo en las terrazas. Para fiesta, Las Verónicas en Playa de las Américas queda a un paseo." },
        { q: "¿Cómo subir a la Montaña de Guaza?", a: "El sendero sale del extremo este de Los Cristianos. Es empinado y sin sombra: ve temprano, con buen calzado y agua. Desde arriba se ve toda la costa sur." },
      ],
    },
    en: {
      metaTitle: "Things to do in Los Cristianos: beaches, boats, restaurants",
      metaDesc: "Things to do in Los Cristianos: Las Vistas beach, the La Gomera ferry, boat trips, diving, Montaña de Guaza and seafood restaurants. Getting there and tips.",
      lead: "Los Cristianos started as a fishing village in Arona and the harbour still shows it. Today it has two sandy beaches, a lively promenade from end to end and the ferry to La Gomera.",
      sections: [
        {
          h: "Los Cristianos beaches",
          p: [
            "Playa de Las Vistas is wide, with light sand and calm water thanks to the breakwaters. It has lifeguards and adapted access, so it works well with kids or reduced mobility.",
            "The town beach next to the harbour is smaller and more local. From the sand you watch the boats and the ferry come and go.",
            "East of the harbour the coast turns rocky and the path towards Montaña de Guaza begins.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Best beaches in Tenerife" },
            { href: "/planes-con-ninos-tenerife", label: "Tenerife with kids" },
          ],
        },
        {
          h: "Boats, diving and La Gomera",
          p: [
            "Boats leave the port to see pilot whales and dolphins, which live all year in the channel between Tenerife and La Gomera. The sea is usually calmer in the morning.",
            "Dive centres run try-dives and boat dives. The water is clear, and turtles are not a rare sight on the south coast.",
            "The ferry to San Sebastián de La Gomera leaves from here too. The crossing is short and the island works well as a day trip. In high season, buy tickets ahead and check the timetable.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/experiencias", label: "Activities in Los Cristianos" },
            { href: "/categoria-producto/experiencias", label: "Experiences in Tenerife" },
          ],
        },
        {
          h: "Montaña de Guaza and walks",
          p: [
            "Montaña de Guaza is a protected natural monument rising above the town. A path climbs from the eastern end of Los Cristianos to the plateau, with views over the whole south coast and La Gomera. It's steep with no shade: start early and bring water.",
            "If you'd rather stay flat, the promenade runs west to Playa de las Américas and Costa Adeje. That's several kilometres by the sea, with terraces along the way.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Hiking trails in Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Free things to do in Tenerife" },
          ],
        },
        {
          h: "Los Cristianos restaurants",
          p: [
            "Fish and seafood near the harbour is the local thing. The streets behind the seafront have tapas bars, pizzerias and international food at lower prices.",
            "In the afternoon, the harbour promenade is the place for a coffee while the ferry comes in. And an ice cream on the seafront after lunch is more or less compulsory.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/restaurantes", label: "Los Cristianos restaurant deals" },
            { href: "/tenerife/los-cristianos/dulces", label: "Ice cream and sweets in Los Cristianos" },
            { href: "/donde-comer-en-tenerife", label: "Where to eat in Tenerife" },
          ],
        },
        {
          h: "Los Cristianos with kids",
          p: [
            "Playa de Las Vistas is one of the easiest beaches in the south with children: sand, calm water and everything close by. A short dolphin-watching trip goes down well at any age.",
            "Siam Park is about 10 minutes by car. The flat, car-free promenade is good for buggies and kids' bikes.",
          ],
          links: [{ href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Things to do in Tenerife with kids" }],
        },
        {
          h: "Getting there and around",
          p: [
            "Tenerife South airport is about 15 minutes away on the TF-1. The TITSA bus station has routes to Santa Cruz, Costa Adeje and Los Gigantes.",
            "The centre is easy on foot. Parking near the harbour is tricky, especially around ferry times: leave the car higher up and walk down.",
            "Plenty of people live here all year, so the town doesn't shut down out of season.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "What can you do in Los Cristianos with kids?", a: "Las Vistas beach, a dolphin-watching boat and an ice cream on the promenade. Siam Park is about 10 minutes by car." },
        { q: "Can you visit La Gomera as a day trip from Los Cristianos?", a: "Yes. Ferries run from Los Cristianos port to San Sebastián de La Gomera. Check the timetable before you go." },
        { q: "What is Los Cristianos like at night?", a: "Dinner on the seafront and drinks on the terraces. For clubs, Las Verónicas in Playa de las Américas is a short walk away." },
        { q: "How do you climb Montaña de Guaza?", a: "The path starts at the eastern end of Los Cristianos. It's steep with no shade: go early, with good shoes and water. From the top you see the whole south coast." },
      ],
    },
  },

  "playa-de-las-americas": {
    es: {
      metaTitle: "Qué hacer en Playa de las Américas: fiesta y restaurantes",
      metaDesc: "Qué hacer en Playa de las Américas: Playa de Troya, El Camisón, surf, Las Verónicas, ocio nocturno y restaurantes. Cómo llegar y consejos para salir de noche.",
      lead: "Playa de las Américas es la zona con más ambiente del sur y se reparte entre Arona y Adeje. De día hay playa y surf. De noche, terrazas, coctelerías y discotecas a pocos pasos del mar.",
      sections: [
        {
          h: "Playas de Las Américas",
          p: [
            "Playa de Troya, en el lado de Adeje, tiene arena, hamacas y aguas protegidas. Es la más cómoda para bañarse y también la que más se llena.",
            "Playa del Camisón, en el lado de Arona, es más tranquila y enlaza por el paseo con Los Cristianos. Entre una y otra hay tramos de roca y pequeñas playas de arena oscura.",
            "El paseo marítimo recorre toda la costa. Puedes ir andando desde Los Cristianos hasta Costa Adeje sin pisar la carretera, con terrazas y sitios para bañarte por el camino.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Mejores playas de Tenerife" },
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
          ],
        },
        {
          h: "Surf en Playa de las Américas",
          p: [
            "Es una de las zonas de surf más conocidas de la isla. La Izquierda y El Conquistador son olas sobre fondo de roca, mejor para gente con nivel.",
            "Para empezar hay escuelas que te llevan al pico más suave según el día y te dejan tabla y neopreno. Las olas dependen del mar de fondo y cambian mucho de un día a otro.",
            "Si entras por roca, usa escarpines. Y respeta el orden en el pico: los locales lo agradecen.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/experiencias", label: "Actividades en Las Américas" },
            { href: "/categoria-producto/experiencias", label: "Experiencias en Tenerife" },
          ],
        },
        {
          h: "Qué hacer de día",
          p: [
            "Siam Park está al lado, en el límite con Costa Adeje. Del puerto de Los Cristianos y de Puerto Colón salen barcos para ver cetáceos, a pocos minutos en coche o andando por el paseo.",
            "El Teide está a alrededor de una hora por carretera. Si el día sale gris o con viento, un spa o una comida larga son buen plan B.",
          ],
          links: [
            { href: "/tenerife/teide", label: "Parque Nacional del Teide" },
            { href: "/que-hacer-en-tenerife-cuando-llueve", label: "Qué hacer en Tenerife cuando llueve" },
          ],
        },
        {
          h: "Ocio nocturno",
          p: [
            "Las Verónicas concentra discotecas y bares de copas frente a la playa. La Golden Mile, la zona comercial paralela al paseo, tiene tiendas de día y terrazas con música en directo de noche.",
            "La noche empieza tarde. Muchos locales no se llenan antes de la una. Lo habitual es cenar en el paseo, tomar algo en una coctelería o una azotea y seguir después.",
            "Para volver, mejor taxi o andando por el paseo. Hay paradas de taxi junto a las zonas de ocio.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/fiesta", label: "Fiesta en Playa de las Américas" },
            { href: "/tenerife/playa-de-las-americas/bebidas", label: "Cócteles y rooftops" },
            { href: "/que-hacer-en-tenerife-de-noche", label: "Qué hacer en Tenerife de noche" },
          ],
        },
        {
          h: "Restaurantes en Playa de las Américas",
          p: [
            "Hay mucha cocina internacional pensada para el turista: asadores, italianos, cocina asiática y desayunos a cualquier hora en los centros comerciales del paseo.",
            "Para comer algo más canario, aléjate un par de calles del paseo o acércate a Los Cristianos, donde hay más pescado junto al puerto.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/restaurantes", label: "Restaurantes en Las Américas" },
            { href: "/donde-comer-en-tenerife", label: "Dónde comer en Tenerife" },
          ],
        },
        {
          h: "Cómo llegar y moverse",
          p: [
            "Desde Tenerife Sur hay unos 20 minutos por la TF-1. Las guaguas de TITSA paran en la avenida principal y conectan con Santa Cruz y el resto del sur.",
            "Dentro de la zona casi todo se hace a pie. El coche complica más que ayuda: aparcar cerca del paseo es difícil, sobre todo por la noche.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "¿Qué hacer en Playa de las Américas de noche?", a: "Las Verónicas es el centro de la fiesta, con discotecas y bares de copas. Antes, cena en una terraza del paseo y toma algo en una coctelería." },
        { q: "¿Qué hacer en Playa de las Américas si llueve?", a: "Llueve poco en el sur, pero si pasa, un spa o un plan gastronómico funcionan bien. Consulta nuestras ideas para días de lluvia." },
        { q: "¿Hay surf en Playa de las Américas?", a: "Sí. Es una de las zonas de surf más conocidas de la isla, con olas de roca para gente con nivel y escuelas para principiantes." },
        { q: "¿Playa de las Américas es buena para familias?", a: "De día, sí: Playa de Troya y el paseo son cómodos con niños y Siam Park está al lado. Para dormir tranquilo, busca alojamiento lejos de Las Verónicas." },
        { q: "¿Se puede ir andando de Las Américas a Los Cristianos?", a: "Sí. El paseo marítimo une las dos zonas por la costa, pasando por Playa del Camisón. Es un paseo llano y agradable." },
      ],
    },
    en: {
      metaTitle: "Things to do in Playa de las Américas: nightlife, food",
      metaDesc: "Things to do in Playa de las Américas: Playa de Troya, El Camisón, surfing, Las Verónicas, nightlife and restaurants. Getting there and night-out tips.",
      lead: "Playa de las Américas is the busiest part of the south, split between Arona and Adeje. Beach and surf by day; terraces, cocktail bars and clubs a few steps from the sea at night.",
      sections: [
        {
          h: "Las Américas beaches",
          p: [
            "Playa de Troya, on the Adeje side, has sand, sunbeds and sheltered water. It's the easiest beach for a swim and also the busiest.",
            "Playa del Camisón, on the Arona side, is quieter and links up with Los Cristianos along the promenade. In between there are rocky stretches and small dark-sand beaches.",
            "The seafront path runs the whole length of the coast. You can walk from Los Cristianos to Costa Adeje without touching a road, with terraces and swimming spots along the way.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Best beaches in Tenerife" },
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
          ],
        },
        {
          h: "Surfing in Playa de las Américas",
          p: [
            "It's one of the best-known surf areas on the island. La Izquierda and El Conquistador are reef breaks over rock, better for experienced surfers.",
            "Beginners can join a school, which picks the gentlest break of the day and provides board and wetsuit. Waves depend on the swell and change a lot from day to day.",
            "Wear reef booties if you go in over rocks. And respect the line-up: the locals notice.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/experiencias", label: "Activities in Las Américas" },
            { href: "/categoria-producto/experiencias", label: "Experiences in Tenerife" },
          ],
        },
        {
          h: "Daytime",
          p: [
            "Siam Park is right next door, on the border with Costa Adeje. Whale-watching boats leave from Los Cristianos and Puerto Colón, a few minutes away by car or on foot along the promenade.",
            "Teide is around an hour's drive. If the day turns grey or windy, a spa or a long lunch makes a good plan B.",
          ],
          links: [
            { href: "/tenerife/teide", label: "Teide National Park" },
            { href: "/que-hacer-en-tenerife-cuando-llueve", label: "Things to do in Tenerife when it rains" },
          ],
        },
        {
          h: "Nightlife",
          p: [
            "Las Verónicas is the strip of clubs and bars facing the beach. The Golden Mile, the shopping area parallel to the promenade, has shops by day and terraces with live music at night.",
            "Nights start late. Many places don't fill up before 1am. The usual plan is dinner on the seafront, a drink at a cocktail bar or rooftop, then on from there.",
            "To get back, take a taxi or walk along the promenade. There are taxi ranks next to the nightlife areas.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/fiesta", label: "Playa de las Américas nightlife" },
            { href: "/tenerife/playa-de-las-americas/bebidas", label: "Cocktails and rooftop bars" },
            { href: "/que-hacer-en-tenerife-de-noche", label: "Tenerife at night" },
          ],
        },
        {
          h: "Playa de las Américas restaurants",
          p: [
            "Most menus are international and aimed at visitors: steakhouses, Italian, Asian food and all-day breakfasts in the shopping centres along the promenade.",
            "For Canarian food, walk a couple of streets back from the seafront or head to Los Cristianos, where there's more fish by the harbour.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/restaurantes", label: "Restaurant deals in Las Américas" },
            { href: "/donde-comer-en-tenerife", label: "Where to eat in Tenerife" },
          ],
        },
        {
          h: "Getting there and around",
          p: [
            "Tenerife South airport is about 20 minutes away on the TF-1. TITSA buses stop on the main avenue and connect with Santa Cruz and the rest of the south.",
            "Inside the resort you can walk almost everywhere. A car is more trouble than help: parking near the seafront is hard, especially at night.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Where do people go out in Playa de las Américas?", a: "Las Verónicas is the heart of it, with clubs and bars. Have dinner on a seafront terrace and a cocktail first." },
        { q: "What can you do in Playa de las Américas when it rains?", a: "It rarely rains in the south, but if it does, a spa or a food plan works well. See our rainy-day ideas." },
        { q: "Can you surf in Playa de las Américas?", a: "Yes. It's one of the best-known surf areas on the island, with reef breaks for experienced surfers and schools for beginners." },
        { q: "Is Playa de las Américas good for families?", a: "By day, yes: Playa de Troya and the promenade are easy with kids and Siam Park is next door. For quiet nights, stay away from Las Verónicas." },
        { q: "Can you walk from Las Américas to Los Cristianos?", a: "Yes. The promenade links the two along the coast, past Playa del Camisón. It's a flat, pleasant walk." },
      ],
    },
  },

  "los-gigantes": {
    es: {
      metaTitle: "Qué hacer en Los Gigantes: acantilados y avistamiento",
      metaDesc: "Qué hacer en Los Gigantes: barcos bajo los acantilados, delfines y calderones, Playa de la Arena, atardeceres y Masca. Consejos y cómo llegar desde el sur.",
      lead: "Los Gigantes es un pueblo pequeño de Santiago del Teide, bajo unos acantilados que caen en vertical al mar. Es uno de los mejores puntos de Europa para ver cetáceos y de los mejores sitios del sur para ver el atardecer.",
      sections: [
        {
          h: "Barcos y avistamiento de cetáceos",
          p: [
            "Lo más popular es salir en barco desde el puerto deportivo. Ves los acantilados desde abajo y, casi siempre, calderones tropicales y delfines mulares, que viven todo el año en el canal entre Tenerife y La Gomera.",
            "Hay salidas cortas de un par de horas y otras más largas que paran a bañarse en una cala bajo los acantilados. Algunas llegan hasta la desembocadura del barranco de Masca. El mar suele estar más tranquilo por la mañana.",
            "Elige empresas con el distintivo de avistamiento responsable: guardan la distancia con los animales y no los persiguen.",
          ],
          links: [
            { href: "/tenerife/los-gigantes/experiencias", label: "Barcos y actividades en Los Gigantes" },
            { href: "/categoria-producto/experiencias", label: "Experiencias en Tenerife" },
          ],
        },
        {
          h: "Playas y piscinas",
          p: [
            "La Playa de la Arena, en Puerto Santiago, es de arena negra volcánica y suele tener bandera azul. Tiene servicios y un paseo con terrazas.",
            "Junto al puerto de Los Gigantes está la pequeña playa de Los Guíos, de arena negra, a los pies del acantilado. A veces se cierra por riesgo de desprendimientos: respeta las señales.",
            "Junto al puerto también hay piscinas de agua salada, útiles cuando hay oleaje. Con mar movido, mejor no bañarse en la costa de roca.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Mejores playas de Tenerife" },
            { href: "/tenerife/top-10/piscinas-naturales-de-tenerife", label: "Piscinas naturales de Tenerife" },
          ],
        },
        {
          h: "Miradores y atardecer",
          p: [
            "El mirador de Archipenque, por encima del pueblo, da la vista clásica de los acantilados y el puerto. Ve con luz de tarde, cuando el sol ilumina la pared.",
            "La costa mira al oeste, así que aquí el sol se pone sobre el mar, con La Gomera enfrente. Las terrazas del puerto y el paseo de Playa de la Arena son buenos sitios para verlo.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-atardeceres-de-tenerife", label: "Mejores atardeceres de Tenerife" },
            { href: "/tenerife/top-10/miradores-de-tenerife", label: "Miradores de Tenerife" },
          ],
        },
        {
          h: "Masca y alrededores",
          p: [
            "Masca, el caserío del barranco, queda a una media hora por una carretera de montaña estrecha y con muchas curvas. Merece la pena, pero conduce con calma y sin prisa por adelantar.",
            "El sendero del barranco de Masca baja hasta el mar y tiene acceso regulado, con reserva y normas que cambian. Antes de ir, consulta en la web oficial del Cabildo si está abierto y cómo se reserva.",
            "Garachico y el norte quedan a unos 40 minutos por Santiago del Teide.",
          ],
          links: [
            { href: "/tenerife/garachico", label: "Garachico" },
            { href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Rutas de senderismo en Tenerife" },
          ],
        },
        {
          h: "Comer en Los Gigantes",
          p: [
            "Alrededor del puerto hay restaurantes de pescado y terrazas para ver el atardecer. Es una zona más tranquila que el resto del sur, con muchos visitantes que repiten y pasan aquí temporadas largas.",
            "En Puerto Santiago y junto a Playa de la Arena hay más opciones, de cocina canaria a internacional.",
          ],
          links: [{ href: "/tenerife/los-gigantes/restaurantes", label: "Restaurantes en Los Gigantes" }],
        },
        {
          h: "Cómo llegar",
          p: [
            "Está a unos 30 minutos en coche de Costa Adeje y a unos 40 del aeropuerto Tenerife Sur. TITSA tiene guaguas desde Los Cristianos y Playa de las Américas.",
            "El aparcamiento junto al puerto se llena a las horas de salida de los barcos. Llega con margen o aparca en la parte alta y baja andando.",
          ],
          links: [
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
            { href: "/tenerife/top-10/que-ver-en-el-sur-de-tenerife", label: "Qué ver en el sur de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "¿Cuándo se ven delfines en Los Gigantes?", a: "Todo el año. Los calderones y delfines mulares viven en esta zona. El mar suele estar más tranquilo por la mañana." },
        { q: "¿Qué barco elegir para ver cetáceos?", a: "Busca empresas con el distintivo de avistamiento responsable, que respetan distancias y tiempos con los animales." },
        { q: "¿Qué hacer en Los Gigantes con niños?", a: "Una salida en barco corta, la Playa de la Arena y las piscinas junto al puerto." },
        { q: "¿Se puede ir a Masca desde Los Gigantes?", a: "Sí, en coche por carretera de montaña, en una media hora. Para bajar el barranco a pie, consulta antes las normas de acceso y la reserva, que publica el Cabildo." },
        { q: "¿Dónde ver el atardecer en Los Gigantes?", a: "En las terrazas del puerto, en el paseo de Playa de la Arena o en el mirador de Archipenque. El sol se pone sobre el mar, con La Gomera enfrente." },
      ],
    },
    en: {
      metaTitle: "Things to do in Los Gigantes: cliffs and whale watching",
      metaDesc: "Things to do in Los Gigantes: boat trips under the cliffs, dolphins and pilot whales, Playa de la Arena, sunsets and Masca. Tips and how to get there.",
      lead: "Los Gigantes is a small town in Santiago del Teide, under cliffs that drop straight into the sea. It's one of the best places in Europe to see whales and dolphins, and one of the best sunset spots in the south.",
      sections: [
        {
          h: "Boat trips and whale watching",
          p: [
            "The main thing is a boat trip from the marina. You see the cliffs from below and, most days, pilot whales and bottlenose dolphins, which live all year in the channel between Tenerife and La Gomera.",
            "There are short trips of a couple of hours and longer ones that stop for a swim in a cove under the cliffs. Some go as far as the mouth of the Masca ravine. The sea is usually calmer in the morning.",
            "Pick operators with the responsible whale-watching badge. They keep their distance and don't chase the animals.",
          ],
          links: [
            { href: "/tenerife/los-gigantes/experiencias", label: "Boat trips and activities in Los Gigantes" },
            { href: "/categoria-producto/experiencias", label: "Experiences in Tenerife" },
          ],
        },
        {
          h: "Beaches and pools",
          p: [
            "Playa de la Arena in Puerto Santiago is a black volcanic sand beach that usually flies the blue flag. It has facilities and a promenade with terraces.",
            "Next to Los Gigantes harbour is little Los Guíos beach, black sand at the foot of the cliff. It's sometimes closed because of rockfall risk, so follow the signs.",
            "There are also seawater pools by the harbour, handy when the sea is rough. With big waves, stay out of the water on the rocky coast.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Best beaches in Tenerife" },
            { href: "/tenerife/top-10/piscinas-naturales-de-tenerife", label: "Natural pools in Tenerife" },
          ],
        },
        {
          h: "Viewpoints and sunset",
          p: [
            "The Archipenque viewpoint, above the town, gives the classic view of the cliffs and the harbour. Go in the afternoon, when the sun lights up the cliff face.",
            "The coast faces west, so the sun sets over the sea with La Gomera opposite. The harbour terraces and the Playa de la Arena promenade are good places to watch it.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-atardeceres-de-tenerife", label: "Best sunsets in Tenerife" },
            { href: "/tenerife/top-10/miradores-de-tenerife", label: "Viewpoints in Tenerife" },
          ],
        },
        {
          h: "Masca and around",
          p: [
            "Masca, the hamlet in the ravine, is about half an hour away on a narrow, winding mountain road. It's worth it, but drive slowly and don't rush to overtake.",
            "The Masca ravine trail goes down to the sea and access is regulated, with booking and rules that change. Before you go, check the Cabildo's official website to see whether it's open and how to book.",
            "Garachico and the north are about 40 minutes away via Santiago del Teide.",
          ],
          links: [
            { href: "/tenerife/garachico", label: "Garachico" },
            { href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Hiking trails in Tenerife" },
          ],
        },
        {
          h: "Eating out",
          p: [
            "Around the harbour you'll find fish restaurants and terraces for sunset. It's much quieter than the rest of the south, with lots of repeat visitors who stay for weeks at a time.",
            "Puerto Santiago and the area by Playa de la Arena have more choice, from Canarian to international food.",
          ],
          links: [{ href: "/tenerife/los-gigantes/restaurantes", label: "Los Gigantes restaurants" }],
        },
        {
          h: "Getting there",
          p: [
            "It's about 30 minutes by car from Costa Adeje and around 40 from Tenerife South airport. TITSA buses run from Los Cristianos and Playa de las Américas.",
            "The car park by the harbour fills up around boat departure times. Leave some margin, or park higher up and walk down.",
          ],
          links: [
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
            { href: "/tenerife/top-10/que-ver-en-el-sur-de-tenerife", label: "What to see in the south of Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "When can you see dolphins in Los Gigantes?", a: "All year round. Pilot whales and bottlenose dolphins live here. The sea is usually calmer in the morning." },
        { q: "How do I choose a whale-watching boat?", a: "Look for operators with the responsible whale-watching badge. They keep proper distances and time limits." },
        { q: "What is there for kids in Los Gigantes?", a: "A short boat trip, Playa de la Arena and the seawater pools by the harbour." },
        { q: "Can you visit Masca from Los Gigantes?", a: "Yes, by car on a mountain road in about half an hour. To hike down the ravine, check the access rules and booking on the Cabildo's website first." },
        { q: "Where can you watch the sunset in Los Gigantes?", a: "From the harbour terraces, the Playa de la Arena promenade or the Archipenque viewpoint. The sun sets over the sea, with La Gomera opposite." },
      ],
    },
  },

  "el-medano": {
    es: {
      metaTitle: "Qué hacer en El Médano: kitesurf, playas y Montaña Roja",
      metaDesc: "Qué hacer en El Médano: kitesurf y windsurf, Montaña Roja, Playa de La Tejita, Montaña Pelada y terrazas con ambiente joven. A 10 minutos de Tenerife Sur.",
      lead: "El Médano es un pueblo de playa de Granadilla de Abona con viento casi todo el año. Ambiente joven, mucho deporte en el agua, dos montañas volcánicas para caminar y menos hoteles grandes que en el resto del sur.",
      sections: [
        {
          h: "Kitesurf y windsurf en El Médano",
          p: [
            "Es uno de los mejores sitios de Europa para kitesurf y windsurf. El alisio sopla del nordeste la mayor parte del año y suele ganar fuerza a mediodía y por la tarde.",
            "Hay escuelas para empezar desde cero y alquiler de material. Los windsurfistas suelen salir desde la zona de El Cabezo, al oeste del pueblo. El kite se concentra en la playa larga que va hacia Montaña Roja.",
            "Si es tu primera vez, entra siempre con escuela. El viento puede ser racheado y empujar mar adentro, y los monitores saben qué zona usar cada día.",
          ],
          links: [
            { href: "/tenerife/el-medano/experiencias", label: "Actividades en El Médano" },
            { href: "/categoria-producto/experiencias", label: "Experiencias en Tenerife" },
          ],
        },
        {
          h: "Playas de El Médano",
          p: [
            "La playa principal, de arena dorada, recorre todo el frente del pueblo. Detrás corre el paseo de madera de Leocadio Machado, que te lleva andando hasta los pies de Montaña Roja.",
            "Al otro lado de la montaña está La Tejita: larga, abierta y sin edificios en primera línea. Con viento suave es de las playas más bonitas del sur. Con viento fuerte, la arena vuela.",
            "Al oeste del pueblo hay costa de roca y la zona de El Cabezo, más para ver a los deportistas que para bañarse.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Mejores playas de Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Qué hacer gratis en Tenerife" },
          ],
        },
        {
          h: "Rutas: Montaña Roja y Montaña Pelada",
          p: [
            "Montaña Roja es una reserva natural. Un sendero corto y marcado sube a la cima, con vistas a La Tejita, al pueblo y, en días claros, al Teide. No hay sombra: lleva agua y gorra y evita las horas centrales.",
            "Hacia el este, Montaña Pelada es un cono volcánico junto al mar con un sendero que llega a su cráter. Es un paseo menos conocido y más tranquilo. En las dos rutas, no salgas del camino: son espacios protegidos.",
          ],
          links: [{ href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Rutas de senderismo en Tenerife" }],
        },
        {
          h: "Comer y tomar algo",
          p: [
            "La plaza junto a la playa es el centro del pueblo: terrazas, cafeterías y comida sencilla. El ambiente es informal, con mucha gente local, surfistas y extranjeros que pasan aquí parte del año.",
            "Para comer pescado, mucha gente va a Los Abrigos, un pequeño pueblo pesquero a pocos minutos en coche hacia el oeste, con restaurantes junto al muelle.",
            "Al caer la tarde el paseo se anima. Un café o una cerveza mirando el mar es el plan más típico del pueblo.",
          ],
          links: [
            { href: "/tenerife/el-medano/restaurantes", label: "Restaurantes en El Médano" },
            { href: "/tenerife/el-medano/bebidas", label: "Bares en El Médano" },
          ],
        },
        {
          h: "Cómo llegar y consejos",
          p: [
            "Está a unos 10 minutos del aeropuerto Tenerife Sur y a unos 25 de Los Cristianos por la TF-1. Los aviones pasan cerca y forman parte del paisaje. TITSA conecta el pueblo con Santa Cruz y el sur.",
            "Aparcar en el centro cuesta en fin de semana, cuando llega gente de toda la isla. Ve pronto o deja el coche en las afueras y camina.",
            "El viento sopla sobre todo por la tarde: para un día de playa tranquilo, ve por la mañana. Lleva algo de abrigo, porque con viento se nota el fresco. Y ponte crema: el viento disimula lo fuerte que pega el sol.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/top-10/que-ver-en-el-sur-de-tenerife", label: "Qué ver en el sur de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "¿Qué hacer en El Médano si no haces kitesurf?", a: "Subir a Montaña Roja o a Montaña Pelada, bañarte en La Tejita, pasear por Leocadio Machado y pasar la tarde en las terrazas de la plaza." },
        { q: "¿Hace mucho viento en El Médano?", a: "Sí, casi todo el año, sobre todo por la tarde. Por eso es famoso entre kitesurfistas y windsurfistas." },
        { q: "¿Se puede aprender kitesurf en El Médano sin experiencia?", a: "Sí. Las escuelas dan cursos desde cero con el material incluido. Se empieza en tierra manejando la cometa y se pasa al agua poco a poco, siempre con monitor." },
        { q: "¿El Médano es bueno para ir con niños?", a: "Sí, sobre todo en días de poco viento y por la mañana. La playa principal es de arena y el paseo es llano. Con viento fuerte, la arena molesta." },
        { q: "¿Cómo llegar a El Médano?", a: "En coche, unos 10 minutos desde el aeropuerto Tenerife Sur por la TF-1. También hay guaguas de TITSA desde Santa Cruz y el sur." },
      ],
    },
    en: {
      metaTitle: "Things to do in El Médano: kitesurfing and Montaña Roja",
      metaDesc: "Things to do in El Médano: kitesurfing and windsurfing, Montaña Roja, La Tejita beach, Montaña Pelada and laid-back terraces. 10 minutes from Tenerife South.",
      lead: "El Médano is a beach town in Granadilla de Abona with wind most days of the year. A young crowd, lots of water sports, two volcanic hills to walk up and fewer big hotels than the rest of the south.",
      sections: [
        {
          h: "Kitesurfing and windsurfing",
          p: [
            "It's one of Europe's top spots for kitesurfing and windsurfing. The trade wind blows from the north-east most of the year and usually picks up around midday and in the afternoon.",
            "Schools teach complete beginners and rent out kit. Windsurfers tend to launch from El Cabezo, west of the town. Kiters gather on the long beach that runs towards Montaña Roja.",
            "If it's your first time, go with a school. The wind can be gusty and push you out to sea, and instructors know which spot to use on the day.",
          ],
          links: [
            { href: "/tenerife/el-medano/experiencias", label: "Activities in El Médano" },
            { href: "/categoria-producto/experiencias", label: "Experiences in Tenerife" },
          ],
        },
        {
          h: "El Médano beaches",
          p: [
            "The main beach, with golden sand, runs along the whole town front. Behind it is the wooden Leocadio Machado boardwalk, which takes you on foot to the base of Montaña Roja.",
            "On the far side of the hill is La Tejita: long, open and with no buildings on the seafront. On a light-wind day it's one of the prettiest beaches in the south. In strong wind, the sand flies.",
            "West of the town the coast turns rocky around El Cabezo, better for watching the sailors than for swimming.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Best beaches in Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Free things to do in Tenerife" },
          ],
        },
        {
          h: "Walks: Montaña Roja and Montaña Pelada",
          p: [
            "Montaña Roja is a nature reserve. A short, marked path climbs to the top, with views over La Tejita, the town and, on clear days, Teide. There's no shade: bring water and a hat, and skip the middle of the day.",
            "To the east, Montaña Pelada is a volcanic cone by the sea with a path into its crater. It's less known and quieter. On both walks, stay on the path: these are protected areas.",
          ],
          links: [{ href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Hiking trails in Tenerife" }],
        },
        {
          h: "Food and drink",
          p: [
            "The square by the beach is the heart of the town: terraces, cafés and simple food. It's informal, with plenty of locals, surfers and foreigners who spend part of the year here.",
            "For fish, many people drive a few minutes west to Los Abrigos, a small fishing village with restaurants by the quay.",
            "In the late afternoon the seafront fills up. A coffee or a beer facing the sea is the most El Médano plan there is.",
          ],
          links: [
            { href: "/tenerife/el-medano/restaurantes", label: "El Médano restaurants" },
            { href: "/tenerife/el-medano/bebidas", label: "Bars in El Médano" },
          ],
        },
        {
          h: "Getting there and tips",
          p: [
            "It's about 10 minutes from Tenerife South airport and 25 from Los Cristianos on the TF-1. Planes fly close by and are part of the scenery. TITSA buses link the town with Santa Cruz and the south.",
            "Parking in the centre is hard at weekends, when people come from all over the island. Arrive early or leave the car on the edge of town and walk in.",
            "The wind is strongest in the afternoon, so go in the morning for a calm beach day. Bring a layer, as the wind feels cool. And wear sunscreen: the breeze hides how strong the sun is.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/top-10/que-ver-en-el-sur-de-tenerife", label: "What to see in the south of Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "What is there to do in El Médano if you don't kitesurf?", a: "Walk up Montaña Roja or Montaña Pelada, swim at La Tejita, stroll the Leocadio Machado boardwalk and spend the afternoon on the terraces around the square." },
        { q: "Is El Médano very windy?", a: "Yes, most of the year and especially in the afternoon. That's why kitesurfers and windsurfers love it." },
        { q: "Can you learn to kitesurf in El Médano with no experience?", a: "Yes. Schools run beginner courses with all the kit included. You start on the sand flying the kite and move into the water step by step, always with an instructor." },
        { q: "Is El Médano good for kids?", a: "Yes, especially on calmer days and in the morning. The main beach is sandy and the boardwalk is flat. In strong wind, blowing sand is a nuisance." },
        { q: "How do I get to El Médano?", a: "About 10 minutes by car from Tenerife South airport on the TF-1. TITSA buses also run there from Santa Cruz and the south." },
      ],
    },
  },

  teide: {
    es: {
      metaTitle: "Qué hacer en el Teide: teleférico, rutas y estrellas",
      metaDesc: "Qué hacer en el Parque Nacional del Teide: teleférico, Roques de García, excursiones, rutas en moto y observación de estrellas. Cómo subir y qué llevar.",
      lead: "El Teide mide 3.715 metros y es el pico más alto de España. Su parque nacional es Patrimonio de la Humanidad y se visita en una mañana o en un día entero.",
      sections: [
        {
          h: "Qué hacer en el Teide",
          p: [
            "El teleférico sube hasta cerca de la cumbre. Para llegar al pico hace falta un permiso gratuito del parque, que se agota con semanas de antelación.",
            "Los Roques de García tienen un sendero circular corto con las vistas más conocidas del parque. Hay más rutas señalizadas para todos los niveles.",
            "Por la noche el cielo es de los más limpios de Europa. Hay excursiones guiadas de observación de estrellas con telescopio.",
          ],
          links: [
            { href: "/tenerife/teide/experiencias", label: "Excursiones al Teide" },
            { href: "/blog/subir-al-teide-en-moto-guia", label: "Subir al Teide en moto" },
          ],
        },
        {
          h: "Cómo subir",
          p: [
            "Hay cuatro carreteras: la TF-21 desde La Orotava y desde Vilaflor, la TF-24 desde La Esperanza y la TF-38 desde Chío. Desde el sur se tarda alrededor de una hora.",
            "TITSA tiene una guagua diaria al parque desde el sur y otra desde Puerto de la Cruz. Mira horarios antes, porque son pocas.",
          ],
        },
        {
          h: "Consejos",
          p: [
            "Lleva abrigo aunque abajo haga calor. Arriba puede haber 15 grados menos y viento. Protección solar y agua, siempre.",
            "Ve temprano: hay menos coches, aparcas mejor y la luz es más bonita. El teleférico cierra con viento fuerte, así que consulta su estado el mismo día.",
          ],
          links: [{ href: "/tenerife/la-orotava", label: "La Orotava, puerta norte al Teide" }],
        },
      ],
      faq: [
        { q: "¿Se necesita permiso para subir al Teide?", a: "Solo para el último tramo hasta el cráter. El permiso es gratuito y se pide en la web de los Parques Nacionales." },
        { q: "¿Qué hacer en el Teide en un día?", a: "Teleférico por la mañana, sendero de Roques de García y bajada por otra carretera para ver paisajes distintos." },
        { q: "¿Se pueden ver estrellas en el Teide?", a: "Sí. Hay excursiones nocturnas con guía y telescopio. Lleva ropa de invierno." },
        { q: "¿Cuánto se tarda en subir al Teide desde Costa Adeje?", a: "Alrededor de una hora en coche por Vilaflor (TF-51 y TF-21)." },
      ],
    },
    en: {
      metaTitle: "Things to do in Teide National Park: cable car, stars",
      metaDesc: "Things to do in Teide National Park: the cable car, Roques de García, tours, motorbike routes and stargazing. How to get up there and what to bring.",
      lead: "Mount Teide is 3,715 metres high, the tallest peak in Spain. The national park is a UNESCO World Heritage Site and works as a half-day or full-day trip.",
      sections: [
        {
          h: "Things to do at Teide",
          p: [
            "The cable car takes you close to the summit. Walking to the very top needs a free park permit, which books up weeks ahead.",
            "Roques de García has a short circular trail with the park's best-known views. There are other marked trails for all levels.",
            "At night the sky is among the clearest in Europe. Guided stargazing tours bring telescopes.",
          ],
          links: [
            { href: "/tenerife/teide/experiencias", label: "Teide tours" },
            { href: "/blog/subir-al-teide-en-moto-guia", label: "Riding to Teide by motorbike" },
          ],
        },
        {
          h: "How to get up",
          p: [
            "Four roads lead in: the TF-21 from La Orotava and from Vilaflor, the TF-24 from La Esperanza and the TF-38 from Chío. From the south it takes about an hour.",
            "TITSA runs one daily bus to the park from the south and one from Puerto de la Cruz. Check times first, as there are few.",
          ],
        },
        {
          h: "Tips",
          p: [
            "Bring a jacket even if it's hot at the coast. It can be 15 degrees colder up there, and windy. Sun cream and water every time.",
            "Go early: fewer cars, easier parking and better light. The cable car stops in strong wind, so check on the day.",
          ],
          links: [{ href: "/tenerife/la-orotava", label: "La Orotava, the northern gateway" }],
        },
      ],
      faq: [
        { q: "Do you need a permit to climb Teide?", a: "Only for the last stretch to the crater. It's free and you apply on the National Parks website." },
        { q: "What can you do at Teide in one day?", a: "Cable car in the morning, the Roques de García trail, then drive down a different road for new scenery." },
        { q: "Can you go stargazing at Teide?", a: "Yes. Guided night tours come with telescopes. Bring winter clothes." },
        { q: "How long does it take to drive to Teide from Costa Adeje?", a: "About an hour via Vilaflor on the TF-51 and TF-21." },
      ],
    },
  },

  "puerto-de-la-cruz": {
    es: {
      metaTitle: "Qué hacer en Puerto de la Cruz: Lago Martiánez y más",
      metaDesc: "Qué hacer en Puerto de la Cruz: Lago Martiánez, Playa Jardín, casco antiguo, Loro Parque y cocina canaria. Planes si llueve, de noche y cómo llegar.",
      lead: "Puerto de la Cruz es el destino clásico del norte. Casco antiguo, piscinas junto al mar y un clima más fresco y verde que el sur.",
      sections: [
        {
          h: "Qué hacer en Puerto de la Cruz",
          p: [
            "El Lago Martiánez es un complejo de piscinas de agua de mar diseñado por César Manrique. Playa Jardín, de arena negra, está rodeada de jardines.",
            "El casco antiguo tiene calles con casas canarias, la plaza del Charco y el pequeño muelle de pescadores. Loro Parque está a las afueras.",
          ],
          links: [{ href: "/tenerife/puerto-de-la-cruz/experiencias", label: "Planes en Puerto de la Cruz" }],
        },
        {
          h: "Comer en el Puerto",
          p: [
            "Aquí hay más cocina canaria que en el sur: papas arrugadas, mojo, pescado y carne de cabra. Los guachinches del valle de La Orotava están a 15 minutos.",
          ],
          links: [
            { href: "/tenerife/puerto-de-la-cruz/restaurantes", label: "Restaurantes en Puerto de la Cruz" },
            { href: "/blog/mejores-guachinches-tenerife-por-zonas", label: "Qué es un guachinche" },
          ],
        },
        {
          h: "Si llueve",
          p: [
            "El norte tiene más nubes que el sur. En un día gris funcionan bien un spa, un masaje o una cata de vinos en el valle.",
          ],
          links: [
            { href: "/tenerife/puerto-de-la-cruz/bienestar", label: "Spa y masajes en Puerto de la Cruz" },
            { href: "/que-hacer-en-tenerife-cuando-llueve", label: "Qué hacer en Tenerife cuando llueve" },
          ],
        },
        {
          h: "Cómo llegar",
          p: [
            "Desde el aeropuerto Tenerife Norte hay unos 25 minutos por la TF-5. Desde Tenerife Sur, alrededor de una hora y cuarto. TITSA tiene guaguas frecuentes a Santa Cruz y La Orotava.",
          ],
          links: [
            { href: "/tenerife/la-orotava", label: "La Orotava" },
            { href: "/tenerife/garachico", label: "Garachico" },
          ],
        },
      ],
      faq: [
        { q: "¿Qué hacer en Puerto de la Cruz si llueve?", a: "Un spa o masaje, un museo, una cata de vinos en el valle o Loro Parque, que tiene zonas cubiertas." },
        { q: "¿Qué hacer en Puerto de la Cruz de noche?", a: "Cenar en el casco antiguo y tomar algo en la plaza del Charco y alrededores. El ambiente es tranquilo." },
        { q: "¿Qué ver en Puerto de la Cruz en un día?", a: "Lago Martiánez, el paseo hasta el muelle, el casco antiguo y la puesta de sol en Playa Jardín." },
      ],
    },
    en: {
      metaTitle: "Things to do in Puerto de la Cruz: Lago Martiánez & more",
      metaDesc: "Things to do in Puerto de la Cruz: Lago Martiánez, Playa Jardín, the old town, Loro Parque and Canarian food. Rainy-day ideas, nights out and getting there.",
      lead: "Puerto de la Cruz is the classic resort of the north. An old town, seawater pools and a cooler, greener climate than the south.",
      sections: [
        {
          h: "Things to do in Puerto de la Cruz",
          p: [
            "Lago Martiánez is a seawater pool complex designed by César Manrique. Playa Jardín is a black-sand beach framed by gardens.",
            "The old town has streets of Canarian houses, Plaza del Charco and a small fishing harbour. Loro Parque is on the edge of town.",
          ],
          links: [{ href: "/tenerife/puerto-de-la-cruz/experiencias", label: "Things to do in Puerto de la Cruz" }],
        },
        {
          h: "Where to eat",
          p: [
            "There's more Canarian cooking here than in the south: wrinkled potatoes, mojo, fish and goat. The guachinches of the Orotava Valley are 15 minutes away.",
          ],
          links: [
            { href: "/tenerife/puerto-de-la-cruz/restaurantes", label: "Puerto de la Cruz restaurants" },
            { href: "/blog/mejores-guachinches-tenerife-por-zonas", label: "What is a guachinche?" },
          ],
        },
        {
          h: "When it rains",
          p: [
            "The north gets more cloud than the south. On a grey day, a spa, a massage or a wine tasting in the valley all work well.",
          ],
          links: [
            { href: "/tenerife/puerto-de-la-cruz/bienestar", label: "Spa and massage in Puerto de la Cruz" },
            { href: "/que-hacer-en-tenerife-cuando-llueve", label: "Rainy-day Tenerife" },
          ],
        },
        {
          h: "Getting there",
          p: [
            "Tenerife North airport is about 25 minutes away on the TF-5. From Tenerife South it's around an hour and a quarter. TITSA buses run often to Santa Cruz and La Orotava.",
          ],
          links: [
            { href: "/tenerife/la-orotava", label: "La Orotava" },
            { href: "/tenerife/garachico", label: "Garachico" },
          ],
        },
      ],
      faq: [
        { q: "What can you do in Puerto de la Cruz when it rains?", a: "A spa or massage, a museum, a wine tasting in the valley, or Loro Parque, which has covered areas." },
        { q: "What is Puerto de la Cruz like at night?", a: "Dinner in the old town and drinks around Plaza del Charco. It's relaxed rather than wild." },
        { q: "What should I see in Puerto de la Cruz in a day?", a: "Lago Martiánez, the seafront walk to the harbour, the old town and sunset at Playa Jardín." },
      ],
    },
  },

  "la-orotava": {
    es: {
      metaTitle: "Qué hacer en La Orotava: casco, guachinches y bodegas",
      metaDesc: "Qué hacer en La Orotava: Casa de los Balcones, casco histórico, guachinches y bodegas del valle. Cómo llegar y cómo combinarlo con el Teide.",
      lead: "La Orotava es una villa histórica en mitad del valle más verde de Tenerife. Casas con balcones de madera, iglesias y, alrededor, viñas y guachinches.",
      sections: [
        {
          h: "Qué ver en La Orotava",
          p: [
            "El casco histórico se recorre a pie. La Casa de los Balcones es la parada más conocida, con su patio y sus balcones de tea.",
            "Los Jardines Victoria tienen vistas sobre el valle y el mar. En la fiesta del Corpus las calles se cubren de alfombras de flores y tierra.",
          ],
        },
        {
          h: "Guachinches y vino",
          p: [
            "El valle está lleno de guachinches: casas de productores que venden su vino con pocos platos caseros. Carne de cabra, costillas con papas y piña, queso asado.",
            "También hay bodegas que hacen visitas y catas de vino de la denominación Valle de La Orotava.",
          ],
          links: [
            { href: "/tenerife/la-orotava/restaurantes", label: "Restaurantes y guachinches en La Orotava" },
            { href: "/tenerife/la-orotava/bebidas", label: "Catas de vino en La Orotava" },
            { href: "/blog/mejores-guachinches-tenerife-por-zonas", label: "Guía de guachinches" },
          ],
        },
        {
          h: "Cómo llegar",
          p: [
            "Está a 10 minutos de Puerto de la Cruz y a unos 25 del aeropuerto Tenerife Norte. Desde aquí sale la TF-21, la carretera norte hacia el Teide.",
            "En el casco aparcar es difícil. Mejor dejar el coche en las afueras y subir andando.",
          ],
          links: [
            { href: "/tenerife/teide", label: "Parque Nacional del Teide" },
            { href: "/tenerife/puerto-de-la-cruz", label: "Puerto de la Cruz" },
          ],
        },
      ],
      faq: [
        { q: "¿Qué ver en La Orotava en una mañana?", a: "La Casa de los Balcones, la iglesia de la Concepción, los Jardines Victoria y un paseo por las calles del casco." },
        { q: "¿Qué es un guachinche?", a: "Un local donde el productor vende su vino de cosecha con comida casera. Son típicos del norte de Tenerife." },
        { q: "¿Se puede combinar La Orotava con el Teide?", a: "Sí. La TF-21 sube desde La Orotava al parque nacional en unos 45 minutos." },
      ],
    },
    en: {
      metaTitle: "Things to do in La Orotava: old town, guachinches, wine",
      metaDesc: "Things to do in La Orotava: Casa de los Balcones, the historic centre, guachinches and wineries in the valley. Getting there and pairing it with Teide.",
      lead: "La Orotava is a historic town in the middle of Tenerife's greenest valley. Wooden balconies and churches in town, vineyards and guachinches all around.",
      sections: [
        {
          h: "What to see in La Orotava",
          p: [
            "The old town is best on foot. Casa de los Balcones is the best-known stop, with its courtyard and carved pine balconies.",
            "Jardines Victoria look out over the valley and the sea. At Corpus Christi the streets are covered in carpets made of flowers and volcanic earth.",
          ],
        },
        {
          h: "Guachinches and wine",
          p: [
            "The valley is full of guachinches: growers' houses selling their own wine with a few home-cooked dishes. Goat stew, ribs with potatoes and corn, grilled cheese.",
            "Some wineries also run tours and tastings of Valle de La Orotava wines.",
          ],
          links: [
            { href: "/tenerife/la-orotava/restaurantes", label: "Restaurants and guachinches in La Orotava" },
            { href: "/tenerife/la-orotava/bebidas", label: "Wine tasting in La Orotava" },
            { href: "/blog/mejores-guachinches-tenerife-por-zonas", label: "Guachinche guide" },
          ],
        },
        {
          h: "Getting there",
          p: [
            "It's 10 minutes from Puerto de la Cruz and about 25 from Tenerife North airport. The TF-21, the northern road up to Teide, starts here.",
            "Parking in the old town is hard. Leave the car on the edge and walk up.",
          ],
          links: [
            { href: "/tenerife/teide", label: "Teide National Park" },
            { href: "/tenerife/puerto-de-la-cruz", label: "Puerto de la Cruz" },
          ],
        },
      ],
      faq: [
        { q: "What can I see in La Orotava in a morning?", a: "Casa de los Balcones, the Concepción church, Jardines Victoria and a walk through the old streets." },
        { q: "What is a guachinche?", a: "A place where a grower sells their own wine with home cooking. They're typical of northern Tenerife." },
        { q: "Can I combine La Orotava with Teide?", a: "Yes. The TF-21 climbs from La Orotava to the national park in about 45 minutes." },
      ],
    },
  },

  garachico: {
    es: {
      metaTitle: "Qué hacer en Garachico: El Caletón y casco histórico",
      metaDesc: "Qué hacer en Garachico: piscinas naturales de El Caletón, casco histórico, Castillo de San Miguel y el Drago de Icod cerca. Cómo llegar y mejor época.",
      lead: "Garachico fue el gran puerto de Tenerife hasta que una erupción en 1706 lo cubrió de lava. Hoy es un pueblo tranquilo con piscinas naturales y casco histórico.",
      sections: [
        {
          h: "Qué hacer en Garachico",
          p: [
            "El Caletón son piscinas naturales formadas por la lava. Con mar en calma te bañas entre rocas volcánicas. Con oleaje se cierran, así que mira antes.",
            "El casco tiene plazas, conventos y el Castillo de San Miguel, que resistió la erupción. Frente a la costa está el Roque de Garachico.",
          ],
        },
        {
          h: "Alrededores",
          p: [
            "Icod de los Vinos, con el Drago Milenario, está a 10 minutos. Por la carretera de El Tanque se sube hacia Masca y Los Gigantes.",
          ],
          links: [
            { href: "/tenerife/los-gigantes", label: "Los Gigantes" },
            { href: "/tenerife/puerto-de-la-cruz", label: "Puerto de la Cruz" },
            { href: "/categoria-producto/experiencias", label: "Rutas y tours por Tenerife" },
          ],
        },
        {
          h: "Comer y llegar",
          p: [
            "Hay restaurantes de pescado y cocina canaria en el casco y junto al mar.",
            "Está a unos 30 minutos de Puerto de la Cruz por la TF-5 y la TF-42, y a unos 45 del aeropuerto Tenerife Norte. TITSA tiene guaguas desde Puerto de la Cruz e Icod.",
          ],
          links: [{ href: "/tenerife/garachico/restaurantes", label: "Restaurantes en Garachico" }],
        },
      ],
      faq: [
        { q: "¿Se puede bañar en El Caletón todo el año?", a: "Depende del mar. Con oleaje se cierra el acceso. En verano suele estar más tranquilo." },
        { q: "¿Qué ver cerca de Garachico?", a: "El Drago Milenario de Icod de los Vinos, Masca y, algo más lejos, Puerto de la Cruz." },
        { q: "¿Merece la pena Garachico en un día?", a: "Sí. En medio día ves el casco y El Caletón. Combínalo con Icod para completar la jornada." },
      ],
    },
    en: {
      metaTitle: "Things to do in Garachico: El Caletón and the old town",
      metaDesc: "Things to do in Garachico: El Caletón rock pools, the historic centre, Castillo de San Miguel and the dragon tree in Icod nearby. Getting there and when to go.",
      lead: "Garachico was Tenerife's main port until an eruption in 1706 buried it in lava. Today it's a quiet town with natural rock pools and a historic centre.",
      sections: [
        {
          h: "Things to do in Garachico",
          p: [
            "El Caletón is a set of natural pools formed by the lava. On calm days you swim between volcanic rocks. In big swell they're closed, so check first.",
            "The old town has squares, convents and Castillo de San Miguel, which survived the eruption. Roque de Garachico sits just offshore.",
          ],
        },
        {
          h: "Nearby",
          p: [
            "Icod de los Vinos, home of the thousand-year-old dragon tree, is 10 minutes away. The road through El Tanque climbs towards Masca and Los Gigantes.",
          ],
          links: [
            { href: "/tenerife/los-gigantes", label: "Los Gigantes" },
            { href: "/tenerife/puerto-de-la-cruz", label: "Puerto de la Cruz" },
            { href: "/categoria-producto/experiencias", label: "Tours around Tenerife" },
          ],
        },
        {
          h: "Food and getting there",
          p: [
            "There are fish and Canarian restaurants in the old town and along the seafront.",
            "It's about 30 minutes from Puerto de la Cruz via the TF-5 and TF-42, and around 45 from Tenerife North airport. TITSA buses run from Puerto de la Cruz and Icod.",
          ],
          links: [{ href: "/tenerife/garachico/restaurantes", label: "Garachico restaurants" }],
        },
      ],
      faq: [
        { q: "Can you swim at El Caletón all year?", a: "It depends on the sea. Access closes in rough weather. Summer is usually calmer." },
        { q: "What is there to see near Garachico?", a: "The dragon tree in Icod de los Vinos, Masca and, a bit further, Puerto de la Cruz." },
        { q: "Is Garachico worth a day trip?", a: "Yes. Half a day covers the old town and El Caletón. Add Icod to fill the day." },
      ],
    },
  },

  "santa-cruz-de-tenerife": {
    es: {
      metaTitle: "Qué hacer en Santa Cruz de Tenerife: mercado y playa",
      metaDesc: "Qué hacer en Santa Cruz de Tenerife: Mercado de Nuestra Señora de África, Las Teresitas, Auditorio, tapas y compras. Planes con niños, gratis y de noche.",
      lead: "Santa Cruz es la capital de la isla. Una ciudad para pasear, comer bien y comprar, con la playa de Las Teresitas a diez minutos.",
      sections: [
        {
          h: "Qué hacer en Santa Cruz",
          p: [
            "El Mercado de Nuestra Señora de África es el mejor sitio para ver producto canario y tomar algo en sus puestos. El Parque García Sanabria es el gran parque del centro.",
            "El Auditorio de Tenerife, junto al mar, es el edificio más fotografiado de la ciudad. Las calles peatonales del centro concentran las tiendas.",
            "Las Teresitas, en San Andrés, es una playa de arena dorada con aguas tranquilas, a unos 10 minutos en coche o guagua.",
          ],
          links: [{ href: "/tenerife/santa-cruz-de-tenerife/experiencias", label: "Planes en Santa Cruz" }],
        },
        {
          h: "Comer y salir",
          p: [
            "La calle La Noria y los alrededores del mercado tienen gastrobares y tascas. Es buena ciudad para ir de tapas y para comer de menú entre semana.",
            "En febrero llega el Carnaval, uno de los más grandes del mundo. Esos días la ciudad se llena y conviene reservar.",
          ],
          links: [
            { href: "/tenerife/santa-cruz-de-tenerife/restaurantes", label: "Restaurantes en Santa Cruz" },
            { href: "/tenerife/santa-cruz-de-tenerife/bebidas", label: "Bares y cócteles en Santa Cruz" },
          ],
        },
        {
          h: "Cómo llegar y moverse",
          p: [
            "El aeropuerto Tenerife Norte está a unos 15 minutos. Desde Tenerife Sur hay unos 45 minutos por la TF-1.",
            "El tranvía une Santa Cruz con La Laguna. La estación de guaguas tiene líneas a toda la isla.",
          ],
          links: [
            { href: "/tenerife/la-laguna", label: "La Laguna" },
            { href: "/tenerife/anaga", label: "Anaga" },
          ],
        },
      ],
      faq: [
        { q: "¿Qué hacer en Santa Cruz de Tenerife gratis?", a: "Pasear por el centro y el Parque García Sanabria, ver el Auditorio por fuera y bañarse en Las Teresitas." },
        { q: "¿Qué hacer en Santa Cruz con niños?", a: "Las Teresitas, el Parque García Sanabria y el Museo de la Naturaleza y Arqueología." },
        { q: "¿Qué hacer en Santa Cruz en un día?", a: "Mercado por la mañana, centro y Auditorio a mediodía, y tarde de playa en Las Teresitas." },
      ],
    },
    en: {
      metaTitle: "Things to do in Santa Cruz de Tenerife: market, beach",
      metaDesc: "Things to do in Santa Cruz de Tenerife: the Nuestra Señora de África market, Las Teresitas, the Auditorio, tapas and shopping. Free, family and night ideas.",
      lead: "Santa Cruz is the island's capital. A city for walking, eating well and shopping, with Las Teresitas beach ten minutes away.",
      sections: [
        {
          h: "Things to do in Santa Cruz",
          p: [
            "The Mercado de Nuestra Señora de África is the place to see Canarian produce and grab a drink at the stalls. Parque García Sanabria is the big park in the centre.",
            "The Auditorio de Tenerife on the seafront is the most photographed building in town. The pedestrian streets in the centre are where the shops are.",
            "Las Teresitas in San Andrés is a golden-sand beach with calm water, about 10 minutes by car or bus.",
          ],
          links: [{ href: "/tenerife/santa-cruz-de-tenerife/experiencias", label: "Things to do in Santa Cruz" }],
        },
        {
          h: "Eating and going out",
          p: [
            "Calle La Noria and the streets around the market have gastrobars and tapas places. It's a good city for tapas and for weekday set lunches.",
            "In February the Carnival takes over, one of the biggest in the world. The city fills up, so book ahead.",
          ],
          links: [
            { href: "/tenerife/santa-cruz-de-tenerife/restaurantes", label: "Santa Cruz restaurants" },
            { href: "/tenerife/santa-cruz-de-tenerife/bebidas", label: "Bars and cocktails in Santa Cruz" },
          ],
        },
        {
          h: "Getting there and around",
          p: [
            "Tenerife North airport is about 15 minutes away. From Tenerife South it's about 45 minutes on the TF-1.",
            "The tram links Santa Cruz with La Laguna. The bus station has routes all over the island.",
          ],
          links: [
            { href: "/tenerife/la-laguna", label: "La Laguna" },
            { href: "/tenerife/anaga", label: "Anaga" },
          ],
        },
      ],
      faq: [
        { q: "What can you do for free in Santa Cruz de Tenerife?", a: "Walk the centre and Parque García Sanabria, see the Auditorio from outside and swim at Las Teresitas." },
        { q: "What is there for kids in Santa Cruz?", a: "Las Teresitas, Parque García Sanabria and the Museum of Nature and Archaeology." },
        { q: "How should I spend a day in Santa Cruz?", a: "The market in the morning, the centre and the Auditorio at midday, and an afternoon at Las Teresitas." },
      ],
    },
  },

  "la-laguna": {
    es: {
      metaTitle: "Qué hacer en La Laguna: casco UNESCO, tapas y noche",
      metaDesc: "Qué hacer en San Cristóbal de La Laguna: casco histórico Patrimonio de la Humanidad, tapas, cafés, vida nocturna y puerta a Anaga. Cómo llegar en tranvía.",
      lead: "La Laguna es Patrimonio de la Humanidad desde 1999. Ciudad universitaria, con calles peatonales, cafés y mucha vida por la noche.",
      sections: [
        {
          h: "Qué ver en La Laguna",
          p: [
            "El casco histórico conserva el trazado original de la ciudad. Se pasea sin coches por calles como Herradores, San Agustín y Obispo Rey Redondo.",
            "La Catedral, la iglesia de la Concepción y las casas con patio se ven en un par de horas a pie.",
          ],
          links: [{ href: "/tenerife/la-laguna/experiencias", label: "Planes en La Laguna" }],
        },
        {
          h: "Tapas, cafés y noche",
          p: [
            "Es la mejor ciudad de la isla para ir de tapas. Hay tascas de toda la vida y bares nuevos en las mismas calles.",
            "Las pastelerías y cafés del centro son famosos entre los locales. De noche, la zona de bares cerca del casco se llena de estudiantes, sobre todo jueves y fines de semana.",
          ],
          links: [
            { href: "/tenerife/la-laguna/restaurantes", label: "Restaurantes en La Laguna" },
            { href: "/tenerife/la-laguna/dulces", label: "Pastelerías y cafés en La Laguna" },
            { href: "/tenerife/la-laguna/fiesta", label: "Salir en La Laguna" },
          ],
        },
        {
          h: "Cómo llegar",
          p: [
            "El aeropuerto Tenerife Norte está en el propio municipio, a unos 10 minutos. El tranvía llega desde Santa Cruz en unos 40 minutos.",
            "Lleva una chaqueta: La Laguna está a más de 500 metros de altura y suele estar más fresca que la costa.",
          ],
          links: [
            { href: "/tenerife/anaga", label: "Anaga" },
            { href: "/tenerife/santa-cruz-de-tenerife", label: "Santa Cruz de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "¿Qué hacer en La Laguna hoy?", a: "Pasear el casco, tomar algo en una tasca y, si tienes coche, subir a Anaga por la tarde." },
        { q: "¿Qué hacer en La Laguna con niños?", a: "El Museo de la Ciencia y el Cosmos, el casco peatonal y una excursión corta a Anaga." },
        { q: "¿Cómo llegar a La Laguna desde Santa Cruz?", a: "En tranvía, o en coche por la TF-5 en unos 15 minutos." },
      ],
    },
    en: {
      metaTitle: "Things to do in La Laguna: UNESCO old town, tapas, nights",
      metaDesc: "Things to do in San Cristóbal de La Laguna: the UNESCO old town, tapas, cafés, student nightlife and the gateway to Anaga. Getting there by tram.",
      lead: "La Laguna has been a UNESCO World Heritage Site since 1999. A university city with pedestrian streets, cafés and plenty going on at night.",
      sections: [
        {
          h: "What to see in La Laguna",
          p: [
            "The old town keeps its original street grid. You can walk car-free along streets such as Herradores, San Agustín and Obispo Rey Redondo.",
            "The cathedral, the Concepción church and the courtyard houses take a couple of hours on foot.",
          ],
          links: [{ href: "/tenerife/la-laguna/experiencias", label: "Things to do in La Laguna" }],
        },
        {
          h: "Tapas, cafés and nights out",
          p: [
            "It's the best city on the island for tapas. Old-school bars and new places share the same streets.",
            "The cake shops and cafés in the centre are local favourites. At night the bar area near the old town fills with students, especially Thursdays and weekends.",
          ],
          links: [
            { href: "/tenerife/la-laguna/restaurantes", label: "La Laguna restaurants" },
            { href: "/tenerife/la-laguna/dulces", label: "Cake shops and cafés in La Laguna" },
            { href: "/tenerife/la-laguna/fiesta", label: "Going out in La Laguna" },
          ],
        },
        {
          h: "Getting there",
          p: [
            "Tenerife North airport is in the municipality, about 10 minutes away. The tram comes up from Santa Cruz in about 40 minutes.",
            "Bring a jacket: La Laguna sits over 500 metres up and is usually cooler than the coast.",
          ],
          links: [
            { href: "/tenerife/anaga", label: "Anaga" },
            { href: "/tenerife/santa-cruz-de-tenerife", label: "Santa Cruz de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "What should I do in La Laguna today?", a: "Walk the old town, have tapas in a traditional bar and, with a car, drive up to Anaga in the afternoon." },
        { q: "What is there for kids in La Laguna?", a: "The Museum of Science and the Cosmos, the pedestrian old town and a short trip into Anaga." },
        { q: "How do I get to La Laguna from Santa Cruz?", a: "By tram, or about 15 minutes by car on the TF-5." },
      ],
    },
  },

  anaga: {
    es: {
      metaTitle: "Qué hacer en Anaga: senderos, miradores y Taganana",
      metaDesc: "Qué hacer en Anaga: bosque de laurisilva, Cruz del Carmen, Taganana, Roque de las Bodegas y miradores. Rutas, cómo llegar y consejos para conducir.",
      lead: "Anaga es un macizo de montañas al noreste de la isla, Reserva de la Biosfera desde 2015. Bosque de laurisilva, caseríos y playas de arena negra.",
      sections: [
        {
          h: "Qué hacer en Anaga",
          p: [
            "Cruz del Carmen tiene centro de visitantes, mirador y el Sendero de los Sentidos, una ruta corta por el bosque apta para todos.",
            "Taganana es un pueblo en la ladera norte, con casas blancas y viñas. Abajo están las playas de Roque de las Bodegas y Benijo, con oleaje fuerte.",
            "El mirador del Pico del Inglés da vistas a los dos lados de la isla cuando no hay nubes.",
          ],
          links: [{ href: "/tenerife/anaga/experiencias", label: "Rutas y tours por Anaga" }],
        },
        {
          h: "Comer en Anaga",
          p: [
            "En Taganana y Roque de las Bodegas hay casas de comidas con pescado y cocina canaria sencilla. Algunas cierran entre semana, así que consulta antes.",
          ],
        },
        {
          h: "Cómo llegar y consejos",
          p: [
            "Se sube desde La Laguna por la TF-12. Cruz del Carmen queda a unos 20 minutos. TITSA tiene guaguas desde La Laguna y Santa Cruz, con pocas frecuencias.",
            "Las carreteras son estrechas y con muchas curvas. Conduce despacio, lleva algo de abrigo y cuenta con niebla en el bosque.",
          ],
          links: [
            { href: "/tenerife/la-laguna", label: "La Laguna" },
            { href: "/tenerife/santa-cruz-de-tenerife", label: "Santa Cruz de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "¿Cuál es la ruta más fácil de Anaga?", a: "El Sendero de los Sentidos en Cruz del Carmen. Es corto, señalizado y apto para niños." },
        { q: "¿Se puede ir a Anaga sin coche?", a: "Sí, con guaguas de TITSA desde La Laguna o Santa Cruz, pero hay pocas al día. Revisa horarios." },
        { q: "¿Se puede bañar en las playas de Anaga?", a: "Benijo y Roque de las Bodegas tienen oleaje fuerte. Báñate solo con el mar en calma." },
      ],
    },
    en: {
      metaTitle: "Things to do in Anaga: hikes, viewpoints and Taganana",
      metaDesc: "Things to do in Anaga: laurel forest, Cruz del Carmen, Taganana, Roque de las Bodegas and viewpoints. Trails, how to get there and tips for the drive.",
      lead: "Anaga is a mountain range in the north-east of the island and a Biosphere Reserve since 2015. Laurel forest, hamlets and black-sand beaches.",
      sections: [
        {
          h: "Things to do in Anaga",
          p: [
            "Cruz del Carmen has a visitor centre, a viewpoint and the Sendero de los Sentidos, a short forest trail suitable for everyone.",
            "Taganana is a village on the north slope with white houses and vines. Below it are Roque de las Bodegas and Benijo beaches, which get big waves.",
            "Pico del Inglés viewpoint looks over both sides of the island when the cloud lifts.",
          ],
          links: [{ href: "/tenerife/anaga/experiencias", label: "Anaga trails and tours" }],
        },
        {
          h: "Eating in Anaga",
          p: [
            "Taganana and Roque de las Bodegas have simple places serving fish and Canarian dishes. Some close on weekdays, so check before you go.",
          ],
        },
        {
          h: "Getting there and tips",
          p: [
            "Drive up from La Laguna on the TF-12. Cruz del Carmen is about 20 minutes away. TITSA buses run from La Laguna and Santa Cruz, but not often.",
            "Roads are narrow and twisty. Drive slowly, bring a layer and expect mist in the forest.",
          ],
          links: [
            { href: "/tenerife/la-laguna", label: "La Laguna" },
            { href: "/tenerife/santa-cruz-de-tenerife", label: "Santa Cruz de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "What is the easiest walk in Anaga?", a: "The Sendero de los Sentidos at Cruz del Carmen. It's short, signposted and fine for children." },
        { q: "Can you visit Anaga without a car?", a: "Yes, on TITSA buses from La Laguna or Santa Cruz, but there are only a few a day. Check times." },
        { q: "Can you swim at Anaga's beaches?", a: "Benijo and Roque de las Bodegas get strong waves. Only swim when the sea is calm." },
      ],
    },
  },
};

export const districts: District[] = [
  {
    slug: "la-caleta",
    zone: "costa-adeje",
    name: "La Caleta",
    image: IMG.seaTerrace,
    center: [28.099, -16.738],
    guide: {
      es: {
        h1: "Qué hacer en La Caleta (Costa Adeje)",
        metaTitle: "Qué hacer en La Caleta, Costa Adeje: playas y pescado",
        metaDesc: "Qué hacer en La Caleta de Adeje: antiguo pueblo pescador con restaurantes de pescado, calas, paseo hasta Playa del Duque y atardeceres frente a La Gomera.",
        lead: "La Caleta es el antiguo pueblo de pescadores del extremo norte de Costa Adeje. Pequeño, junto al mar, y conocido por comer pescado mirando a La Gomera. Es el rincón más tranquilo de la costa, sin grandes avenidas entre las casas y el agua.",
        sections: [
          {
            h: "Qué hacer en La Caleta",
            p: [
              "Junto al pueblo hay una cala pequeña de piedra y arena oscura, con algunas barcas varadas. El agua suele estar tranquila y entre las rocas se ven peces con unas simples gafas de buceo.",
              "Hacia el sur, el paseo marítimo lleva a Playa del Duque en unos 15 minutos a pie. Es el tramo más agradable para caminar al final de la tarde, con el sol bajando detrás de La Gomera.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
              { href: "/tenerife/costa-adeje/experiencias", label: "Actividades en Costa Adeje" },
            ],
          },
          {
            h: "El camino a Diego Hernández",
            p: [
              "Al norte del pueblo empieza un sendero de tierra que sigue la costa hasta la playa de Diego Hernández. No hay carretera: solo se llega andando.",
              "Es una playa de arena clara y agua limpia, sin chiringuitos, hamacas ni sombra. Lleva agua, gorra y calzado cerrado, porque el camino tiene piedra suelta y algún desnivel. Evita las horas centrales del día en verano.",
            ],
            links: [
              { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Las mejores playas de Tenerife" },
              { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Qué hacer gratis en Tenerife" },
            ],
          },
          {
            h: "Comer en La Caleta",
            p: [
              "Es la zona de Costa Adeje con más restaurantes de pescado y marisco junto al agua. Lo habitual es pedir el pescado del día, papas arrugadas con mojo y algo de marisco para compartir.",
              "Por la tarde las terrazas se llenan para ver el atardecer, así que reserva y pide mesa en primera línea. A mediodía hay más sitio y el ambiente es más relajado.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurantes en Costa Adeje" },
              { href: "/cena-romantica-tenerife", label: "Cena romántica en Tenerife" },
              { href: "/planes-en-pareja-tenerife", label: "Planes en pareja" },
            ],
          },
          {
            h: "Atardeceres y fiestas",
            p: [
              "La Caleta mira al oeste, con La Gomera enfrente. Es uno de los mejores puntos del sur para ver la puesta de sol sin salir del paseo.",
              "En enero el pueblo celebra a San Sebastián, su patrón, junto a la ermita del mismo nombre. Es una fiesta popular con romería en la que los animales se acercan al mar.",
            ],
            links: [
              { href: "/tenerife/top-10/mejores-atardeceres-de-tenerife", label: "Mejores atardeceres de Tenerife" },
              { href: "/tenerife/top-10/fiestas-de-tenerife", label: "Fiestas de Tenerife" },
            ],
          },
          {
            h: "Cómo llegar",
            p: [
              "Está a unos 25 minutos del aeropuerto Tenerife Sur por la TF-1. Las guaguas de TITSA paran en la parte alta. Desde el resto de Costa Adeje se llega bien a pie por el paseo.",
              "En coche, el aparcamiento en el pueblo es escaso y se llena a la hora de comer y al atardecer. Si puedes, ven andando o en taxi.",
            ],
            links: [{ href: "/tenerife/costa-adeje", label: "Todo Costa Adeje" }],
          },
        ],
        faq: [
          { q: "¿Qué hacer en La Caleta de Adeje?", a: "Bañarte en la cala, caminar hasta la playa de Diego Hernández y cenar pescado frente al mar al atardecer." },
          { q: "¿Se puede ir andando de La Caleta a Playa del Duque?", a: "Sí, por el paseo marítimo, en unos 15 minutos." },
          { q: "¿Cómo se llega a la playa de Diego Hernández?", a: "Solo a pie, por un sendero de costa que sale del norte de La Caleta. No tiene servicios: lleva agua y protección para el sol." },
          { q: "¿La Caleta es buena para ir en pareja?", a: "Sí. Es tranquila y sus terrazas junto al mar son un plan clásico para cenar en pareja." },
        ],
      },
      en: {
        h1: "Things to do in La Caleta, Costa Adeje",
        metaTitle: "Things to do in La Caleta, Costa Adeje: coves and seafood",
        metaDesc: "Things to do in La Caleta, Costa Adeje: an old fishing village with seafood restaurants, coves, a coastal walk to Playa del Duque and sunsets over La Gomera.",
        lead: "La Caleta is the old fishing village at the northern end of Costa Adeje. Small, right on the water, and known for fish dinners facing La Gomera. It's the quietest corner of the coast, with no big roads between the houses and the sea.",
        sections: [
          {
            h: "Things to do in La Caleta",
            p: [
              "There's a small cove of pebbles and dark sand by the village, with a few fishing boats pulled up on shore. The water is usually calm, and a simple mask is enough to see fish around the rocks.",
              "Heading south, the promenade takes you to Playa del Duque in about 15 minutes' walk. It's the nicest stretch for a late-afternoon stroll, with the sun dropping behind La Gomera.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
              { href: "/tenerife/costa-adeje/experiencias", label: "Activities in Costa Adeje" },
            ],
          },
          {
            h: "The path to Diego Hernández",
            p: [
              "North of the village, a dirt path follows the coast to Diego Hernández beach. There's no road: you can only get there on foot.",
              "The beach has light sand and clear water, but no kiosk, sunbeds or shade. Bring water, a hat and proper shoes, as the path has loose stones and some ups and downs. Avoid the middle of the day in summer.",
            ],
            links: [
              { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Best beaches in Tenerife" },
              { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Free things to do in Tenerife" },
            ],
          },
          {
            h: "Eating in La Caleta",
            p: [
              "It's the part of Costa Adeje with the most fish and seafood restaurants by the water. The usual order is the catch of the day, wrinkled potatoes with mojo and some seafood to share.",
              "Terraces fill up at sunset, so book and ask for a front-row table. At lunchtime it's easier to get a seat and the mood is more relaxed.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/restaurantes", label: "Costa Adeje restaurant deals" },
              { href: "/cena-romantica-tenerife", label: "Romantic dinner in Tenerife" },
              { href: "/planes-en-pareja-tenerife", label: "Couples' ideas" },
            ],
          },
          {
            h: "Sunsets and fiestas",
            p: [
              "La Caleta faces west, with La Gomera straight ahead. It's one of the best places in the south to watch the sunset without leaving the promenade.",
              "In January the village celebrates its patron, San Sebastián, at the small chapel of the same name. It's a local fiesta with a pilgrimage in which animals are led down to the sea.",
            ],
            links: [
              { href: "/tenerife/top-10/mejores-atardeceres-de-tenerife", label: "Best sunsets in Tenerife" },
              { href: "/tenerife/top-10/fiestas-de-tenerife", label: "Tenerife fiestas" },
            ],
          },
          {
            h: "Getting there",
            p: [
              "It's about 25 minutes from Tenerife South airport on the TF-1. TITSA buses stop at the top of the village. From the rest of Costa Adeje, the promenade is an easy walk.",
              "Parking in the village is scarce and fills up at lunch and around sunset. If you can, walk in or take a taxi.",
            ],
            links: [{ href: "/tenerife/costa-adeje", label: "All of Costa Adeje" }],
          },
        ],
        faq: [
          { q: "What is there to do in La Caleta?", a: "Swim in the cove, walk to Diego Hernández beach and have a fish dinner by the sea at sunset." },
          { q: "Can you walk from La Caleta to Playa del Duque?", a: "Yes, along the promenade in about 15 minutes." },
          { q: "How do you get to Diego Hernández beach?", a: "Only on foot, along a coastal path from the north end of La Caleta. There are no facilities, so bring water and sun protection." },
          { q: "Is La Caleta good for couples?", a: "Yes. It's quiet, and a seafront dinner there is a classic date night." },
        ],
      },
    },
  },
  {
    slug: "playa-del-duque",
    zone: "costa-adeje",
    name: "Playa del Duque",
    image: IMG.beach,
    center: [28.0925, -16.7395],
    guide: {
      es: {
        h1: "Qué hacer en Playa del Duque (Costa Adeje)",
        metaTitle: "Qué hacer en Playa del Duque: playa, spa y restaurantes",
        metaDesc: "Qué hacer en Playa del Duque, Costa Adeje: playa de arena dorada, paseo marítimo, spa de hotel, compras y restaurantes con vistas. Cómo llegar y consejos.",
        lead: "Playa del Duque es la zona más cuidada de Costa Adeje. Arena dorada, hoteles grandes, paseo marítimo y el centro comercial Plaza del Duque. Es el sitio para un día de playa cómodo y una cena con vistas.",
        sections: [
          {
            h: "La playa",
            p: [
              "La playa tiene arena clara, hamacas y sombrillas de alquiler, duchas y aguas tranquilas casi todo el año. En temporada hay socorristas.",
              "Es una playa de tamaño medio, así que en agosto y en Semana Santa se llena pronto. Si quieres primera fila, llega a primera hora de la mañana.",
            ],
            links: [
              { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Las mejores playas de Tenerife" },
            ],
          },
          {
            h: "Paseo marítimo",
            p: [
              "El paseo une La Caleta al norte con Fañabé y Torviscas al sur. Es llano, está bien cuidado y se puede recorrer con carrito o en silla de ruedas en casi todo su trazado.",
              "Andar hasta La Caleta lleva unos 15 minutos. Hacia el sur, en media hora larga llegas a la zona de Puerto Colón, de donde salen los barcos.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
              { href: "/tenerife/costa-adeje/experiencias", label: "Actividades en Costa Adeje" },
            ],
          },
          {
            h: "Spa y descanso",
            p: [
              "Muchos hoteles de la zona tienen spa abierto también a clientes externos, con circuito de aguas, sauna y masajes. Es un buen plan para una tarde nublada o para el último día del viaje.",
              "Reserva con antelación, sobre todo en fin de semana, y pregunta si el circuito incluye toalla y albornoz.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/bienestar", label: "Spa en Costa Adeje" },
              { href: "/spa-tenerife", label: "Spa en Tenerife" },
            ],
          },
          {
            h: "Comer y comprar",
            p: [
              "En el paseo y en Plaza del Duque hay restaurantes con terraza, cafeterías y tiendas de moda. Es la zona más cara del sur.",
              "Para comer más barato, camina hacia Fañabé o Torviscas. Para pescado junto al agua, La Caleta está a un paseo. Al atardecer, las terrazas orientadas a La Gomera son las más buscadas.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurantes en Costa Adeje" },
              { href: "/cena-romantica-tenerife", label: "Cena romántica en Tenerife" },
            ],
          },
          {
            h: "Cómo llegar",
            p: [
              "Está a unos 20 minutos del aeropuerto Tenerife Sur por la TF-1. Hay guaguas de TITSA en la avenida principal y aparcamiento público cerca de la playa, que se llena pronto.",
              "Si te alojas en Fañabé o Torviscas, lo más cómodo es venir andando por el paseo.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
              { href: "/tenerife/costa-adeje", label: "Todo Costa Adeje" },
            ],
          },
        ],
        faq: [
          { q: "¿Playa del Duque es buena para niños?", a: "Sí. Suele tener aguas tranquilas y servicios en la playa. Fañabé, al lado, es aún más familiar." },
          { q: "¿Dónde aparcar en Playa del Duque?", a: "Hay aparcamiento público junto a la playa y en la zona comercial. En temporada alta se llena pronto." },
          { q: "¿Qué hacer en Playa del Duque si está nublado?", a: "Un circuito de spa, un paseo hasta La Caleta o compras en Plaza del Duque." },
          { q: "¿Playa del Duque es cara?", a: "Es la zona más cara del sur para comer y alojarse. La playa y el paseo son gratis, y a pocos minutos andando, en Fañabé y Torviscas, hay opciones más baratas." },
          { q: "¿Qué playas hay cerca de Playa del Duque?", a: "Al norte, la cala de La Caleta y, más allá a pie, la playa de Diego Hernández. Al sur, Fañabé y Torviscas, todas unidas por el paseo marítimo." },
        ],
      },
      en: {
        h1: "Things to do in Playa del Duque, Costa Adeje",
        metaTitle: "Things to do in Playa del Duque: beach, spa, restaurants",
        metaDesc: "Things to do in Playa del Duque, Costa Adeje: a golden-sand beach, the promenade, hotel spas, shopping and restaurants with a view. Getting there and tips.",
        lead: "Playa del Duque is the most polished part of Costa Adeje. Golden sand, big hotels, the seafront promenade and the Plaza del Duque shopping centre. It's the place for an easy beach day and dinner with a view.",
        sections: [
          {
            h: "The beach",
            p: [
              "The beach has light sand, sunbeds and parasols for hire, showers and calm water most of the year. There are lifeguards in season.",
              "It's a medium-sized beach, so in August and at Easter it fills up early. For a front-row spot, arrive first thing in the morning.",
            ],
            links: [
              { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Best beaches in Tenerife" },
            ],
          },
          {
            h: "The promenade",
            p: [
              "The promenade runs north to La Caleta and south to Fañabé and Torviscas. It's flat and well kept, and most of it works with a pushchair or wheelchair.",
              "Walking to La Caleta takes about 15 minutes. Heading south, a good half hour gets you to the Puerto Colón area, where the boats leave from.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
              { href: "/tenerife/costa-adeje/experiencias", label: "Activities in Costa Adeje" },
            ],
          },
          {
            h: "Spas and downtime",
            p: [
              "Many hotels here open their spas to non-residents, with hydrotherapy circuits, saunas and massages. It's a good plan for a cloudy afternoon or the last day of a trip.",
              "Book ahead, especially at weekends, and check whether towels and robes are included.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/bienestar", label: "Spas in Costa Adeje" },
              { href: "/spa-tenerife", label: "Spa deals in Tenerife" },
            ],
          },
          {
            h: "Eating and shopping",
            p: [
              "The promenade and Plaza del Duque have terrace restaurants, cafés and fashion shops. It's the priciest area in the south.",
              "For cheaper food, walk towards Fañabé or Torviscas. For fish by the water, La Caleta is a short stroll away. At sunset, terraces facing La Gomera are the most sought after.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/restaurantes", label: "Costa Adeje restaurants" },
              { href: "/cena-romantica-tenerife", label: "Romantic dinner in Tenerife" },
            ],
          },
          {
            h: "Getting there",
            p: [
              "It's about 20 minutes from Tenerife South airport on the TF-1. TITSA buses stop on the main road, and there's public parking near the beach that fills up early.",
              "If you're staying in Fañabé or Torviscas, the easiest way in is on foot along the promenade.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
              { href: "/tenerife/costa-adeje", label: "All of Costa Adeje" },
            ],
          },
        ],
        faq: [
          { q: "Is Playa del Duque good for children?", a: "Yes. The water is usually calm and there are facilities on the beach. Fañabé next door is even more family-oriented." },
          { q: "Where can I park at Playa del Duque?", a: "There's public parking by the beach and around the shopping area. In high season it fills up early." },
          { q: "What can you do at Playa del Duque on a cloudy day?", a: "A spa circuit, a walk to La Caleta or shopping at Plaza del Duque." },
          { q: "Is Playa del Duque expensive?", a: "It's the priciest area in the south to eat and stay. The beach and promenade are free, and Fañabé and Torviscas, a few minutes' walk away, have cheaper options." },
          { q: "Which beaches are near Playa del Duque?", a: "To the north, the cove at La Caleta and, further on foot, Diego Hernández beach. To the south, Fañabé and Torviscas, all linked by the promenade." },
        ],
      },
    },
  },
  {
    slug: "fanabe",
    zone: "costa-adeje",
    name: "Fañabé",
    image: IMG.costaSur,
    center: [28.0865, -16.735],
    guide: {
      es: {
        h1: "Qué hacer en Fañabé (Costa Adeje)",
        metaTitle: "Qué hacer en Fañabé, Costa Adeje: playa y planes en familia",
        metaDesc: "Qué hacer en Playa de Fañabé, Costa Adeje: playa larga de arena, paseo marítimo, deportes acuáticos, Siam Park cerca y restaurantes para todos los bolsillos.",
        lead: "Fañabé es la playa larga del centro de Costa Adeje. Arena, paseo, hoteles familiares y terrazas para todos los presupuestos. Queda entre Playa del Duque y Torviscas, y casi todo está a un paseo.",
        sections: [
          {
            h: "La playa de Fañabé",
            p: [
              "La playa es amplia, con hamacas, duchas, socorristas en temporada y aguas protegidas por espigones. Es de las más cómodas del sur para ir con niños.",
              "Los espigones dividen la playa en tramos con el agua más calmada. Aun así, mira la bandera antes de bañarte: con mar de fondo también aquí entran olas.",
            ],
            links: [
              { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Las mejores playas de Tenerife" },
              { href: "/planes-con-ninos-tenerife", label: "Planes con niños" },
            ],
          },
          {
            h: "Deportes acuáticos",
            p: [
              "En la playa suele haber alquiler de kayak, paddle surf y otras actividades. Es un buen sitio para probar el paddle por primera vez, con el agua tranquila de la mañana.",
              "Desde Puerto Colón, al sur, salen barcos para ver cetáceos, catamaranes y motos de agua. Se llega andando por el paseo.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/experiencias", label: "Actividades en Costa Adeje" },
              { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio y Puerto Colón" },
            ],
          },
          {
            h: "Con niños",
            p: [
              "Siam Park queda a unos minutos en coche, y Aqualand, en San Eugenio Alto, también está cerca. Con el agua tranquila de Fañabé y el paseo llano, es fácil moverse con carrito.",
              "En verano el sol pega fuerte desde media mañana. Alquila sombrilla o busca las horas de primera hora y última de la tarde.",
            ],
            links: [
              { href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Qué hacer en Tenerife con niños" },
            ],
          },
          {
            h: "Comer en Fañabé",
            p: [
              "En el paseo y en los centros comerciales de detrás hay de todo: cocina canaria, italianos, asadores y comida rápida. Algo más barato que Playa del Duque.",
              "Para un helado después de la playa o un café con vistas, el propio paseo tiene terrazas en casi cada tramo.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurantes en Costa Adeje" },
              { href: "/tenerife/costa-adeje/dulces", label: "Helados y dulces en Costa Adeje" },
            ],
          },
          {
            h: "Cómo llegar",
            p: [
              "Está a unos 20 minutos del aeropuerto Tenerife Sur. TITSA para en la avenida principal. Por el paseo llegas andando a Playa del Duque o a Torviscas y Puerto Colón.",
              "Aparcar junto a la playa es difícil en temporada alta. Si te alojas en Costa Adeje, ven a pie.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
              { href: "/tenerife/costa-adeje", label: "Todo Costa Adeje" },
            ],
          },
        ],
        faq: [
          { q: "¿Fañabé es buena playa para niños?", a: "Sí. Tiene arena, aguas protegidas por espigones y socorristas en temporada." },
          { q: "¿Qué hay cerca de Fañabé?", a: "Playa del Duque al norte, Torviscas y Puerto Colón al sur, y Siam Park a pocos minutos en coche." },
          { q: "¿Se pueden hacer deportes acuáticos en Fañabé?", a: "Sí, suele haber alquiler de kayak y paddle surf en la playa. Desde Puerto Colón salen barcos y motos de agua." },
          { q: "¿Fañabé o Playa del Duque?", a: "Fañabé es más larga, más familiar y algo más barata para comer. Playa del Duque es más pequeña y exclusiva. Están unidas por el paseo, así que puedes ir de una a otra a pie." },
          { q: "¿Hay sombra en la playa de Fañabé?", a: "La sombra natural es escasa. Se alquilan sombrillas y hamacas en la playa, y el paseo tiene terrazas donde refugiarse en las horas de más sol." },
        ],
      },
      en: {
        h1: "Things to do in Fañabé, Costa Adeje",
        metaTitle: "Things to do in Fañabé, Costa Adeje: beach and family fun",
        metaDesc: "Things to do in Fañabé, Costa Adeje: a long sandy beach, the seafront promenade, water sports, Siam Park nearby and restaurants for every budget.",
        lead: "Fañabé is the long beach in the middle of Costa Adeje. Sand, a promenade, family hotels and terraces for every budget. It sits between Playa del Duque and Torviscas, and almost everything is within walking distance.",
        sections: [
          {
            h: "Fañabé beach",
            p: [
              "The beach is wide, with sunbeds, showers, lifeguards in season and water sheltered by breakwaters. It's one of the easiest beaches in the south with kids.",
              "The breakwaters split the beach into calmer sections. Still, check the flag before swimming: when there's a swell, waves reach this beach too.",
            ],
            links: [
              { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Best beaches in Tenerife" },
              { href: "/planes-con-ninos-tenerife", label: "Tenerife with kids" },
            ],
          },
          {
            h: "Water sports",
            p: [
              "Kayaks, paddleboards and other activities are usually for hire on the beach. It's a good place to try paddleboarding for the first time, in the calm morning water.",
              "Whale-watching boats, catamarans and jet skis leave from Puerto Colón, just south. You can walk there along the promenade.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/experiencias", label: "Activities in Costa Adeje" },
              { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio and Puerto Colón" },
            ],
          },
          {
            h: "With kids",
            p: [
              "Siam Park is a few minutes' drive away, and Aqualand in San Eugenio Alto is close too. With Fañabé's calm water and the flat promenade, getting around with a pushchair is easy.",
              "In summer the sun is strong from mid-morning. Hire a parasol or stick to early morning and late afternoon.",
            ],
            links: [
              { href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Things to do in Tenerife with kids" },
            ],
          },
          {
            h: "Eating in Fañabé",
            p: [
              "The promenade and the shopping centres behind it have everything: Canarian, Italian, steakhouses and fast food. A little cheaper than Playa del Duque.",
              "For an ice cream after the beach or a coffee with a view, there are terraces along almost every stretch of the promenade.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/restaurantes", label: "Costa Adeje restaurants" },
              { href: "/tenerife/costa-adeje/dulces", label: "Ice cream and sweets in Costa Adeje" },
            ],
          },
          {
            h: "Getting there",
            p: [
              "It's about 20 minutes from Tenerife South airport. TITSA buses stop on the main road. The promenade takes you on foot to Playa del Duque or to Torviscas and Puerto Colón.",
              "Parking by the beach is hard in high season. If you're staying in Costa Adeje, walk.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
              { href: "/tenerife/costa-adeje", label: "All of Costa Adeje" },
            ],
          },
        ],
        faq: [
          { q: "Is Fañabé a good beach for kids?", a: "Yes. It's sandy, sheltered by breakwaters and has lifeguards in season." },
          { q: "What is near Fañabé?", a: "Playa del Duque to the north, Torviscas and Puerto Colón to the south, and Siam Park a few minutes' drive away." },
          { q: "Can you do water sports at Fañabé?", a: "Yes, kayaks and paddleboards are usually for hire on the beach. Boats and jet skis go from Puerto Colón." },
          { q: "Fañabé or Playa del Duque?", a: "Fañabé is longer, more family-oriented and a little cheaper to eat. Playa del Duque is smaller and more upmarket. The promenade links them, so you can walk from one to the other." },
          { q: "Is there shade on Fañabé beach?", a: "There's little natural shade. Parasols and sunbeds are for hire on the beach, and the promenade has terraces to escape the midday sun." },
        ],
      },
    },
  },
  {
    slug: "san-eugenio",
    zone: "costa-adeje",
    name: "San Eugenio",
    image: IMG.moto,
    center: [28.0835, -16.731],
    guide: {
      es: {
        h1: "Qué hacer en San Eugenio (Costa Adeje)",
        metaTitle: "Qué hacer en San Eugenio, Costa Adeje: Aqualand y barcos",
        metaDesc: "Qué hacer en San Eugenio, Costa Adeje: Aqualand, barcos desde Puerto Colón, rutas en moto desde San Eugenio Alto, playas cercanas y dónde comer.",
        lead: "San Eugenio está entre Torviscas y Playa de las Américas. San Eugenio Bajo queda junto al mar y Puerto Colón; San Eugenio Alto sube hacia el interior, donde está Aqualand. Es una zona práctica: barcos, parque acuático y playa a poca distancia.",
        sections: [
          {
            h: "Puerto Colón y los barcos",
            p: [
              "Puerto Colón, a pocos minutos a pie de San Eugenio Bajo, es el principal punto de salida de barcos de Costa Adeje. Salen excursiones para ver ballenas y delfines, catamaranes, salidas de pesca y motos de agua.",
              "Las salidas de mañana suelen tener el mar más tranquilo. Lleva protección solar, una capa de abrigo y, si te mareas, toma algo antes de embarcar.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/experiencias", label: "Actividades en Costa Adeje" },
              { href: "/categoria-producto/experiencias", label: "Experiencias en Tenerife" },
            ],
          },
          {
            h: "Aqualand",
            p: [
              "Aqualand Costa Adeje, el parque acuático, está en San Eugenio Alto. Tiene toboganes, piscinas y zonas para niños pequeños, y es una alternativa más compacta a Siam Park.",
              "Compra la entrada con antelación en temporada alta y llega a la apertura para hacer los toboganes con menos cola.",
            ],
            links: [
              { href: "/planes-con-ninos-tenerife", label: "Planes con niños" },
              { href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Qué hacer en Tenerife con niños" },
            ],
          },
          {
            h: "Rutas en moto",
            p: [
              "Desde San Eugenio Alto salen también rutas en moto hacia el Teide y la costa. Teide Moto Experience, socio de Vengapass, tiene su base aquí.",
              "La subida al Teide desde el sur pasa por pinares y cambia mucho de temperatura. Lleva ropa de abrigo aunque abajo haga calor.",
            ],
            links: [
              { href: "/vendors/teide-moto-experience", label: "Teide Moto Experience" },
              { href: "/tenerife/teide", label: "Parque Nacional del Teide" },
            ],
          },
          {
            h: "Playas y comida",
            p: [
              "Las playas más cercanas son Torviscas, Playa de El Bobo y la de Puerto Colón. Son de arena, con servicios y aguas protegidas.",
              "Alrededor de Puerto Colón hay restaurantes, bares y terrazas con ambiente hasta tarde. Para salir de copas de verdad, Las Verónicas, en Playa de las Américas, queda a unos minutos.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurantes en Costa Adeje" },
              { href: "/tenerife/costa-adeje/bebidas", label: "Bares en Costa Adeje" },
              { href: "/que-hacer-en-tenerife-de-noche", label: "Qué hacer en Tenerife de noche" },
            ],
          },
          {
            h: "Cómo llegar",
            p: [
              "Está a unos 20 minutos del aeropuerto Tenerife Sur por la TF-1. Las guaguas de TITSA paran en la avenida que cruza la zona.",
              "San Eugenio Alto tiene cuestas fuertes: si vas a pie desde la playa, cuenta con subida. Con niños o calor, mejor en taxi o en coche.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
              { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
            ],
          },
        ],
        faq: [
          { q: "¿Dónde está Aqualand en Costa Adeje?", a: "En San Eugenio Alto, a unos minutos en coche de las playas de Costa Adeje." },
          { q: "¿De dónde salen los barcos en Costa Adeje?", a: "De Puerto Colón, junto a San Eugenio Bajo." },
          { q: "¿Se puede ir andando de San Eugenio a la playa?", a: "Desde San Eugenio Bajo, sí: Torviscas y El Bobo están a pocos minutos. Desde San Eugenio Alto la vuelta es cuesta arriba." },
          { q: "¿Qué hacer en San Eugenio de noche?", a: "Cenar y tomar algo alrededor de Puerto Colón. Las Verónicas, en Playa de las Américas, está a unos minutos." },
          { q: "¿San Eugenio es buena base para alojarse?", a: "Sí, si quieres tenerlo todo cerca: barcos en Puerto Colón, Aqualand, playas tranquilas y el ambiente de Las Américas a pocos minutos. Elige San Eugenio Bajo si no quieres cuestas." },
        ],
      },
      en: {
        h1: "Things to do in San Eugenio, Costa Adeje",
        metaTitle: "Things to do in San Eugenio, Costa Adeje: Aqualand, boats",
        metaDesc: "Things to do in San Eugenio, Costa Adeje: Aqualand, boat trips from Puerto Colón, motorbike tours from San Eugenio Alto, nearby beaches and where to eat.",
        lead: "San Eugenio sits between Torviscas and Playa de las Américas. San Eugenio Bajo is by the sea and Puerto Colón; San Eugenio Alto climbs inland to Aqualand. It's a practical base: boats, a water park and the beach all close by.",
        sections: [
          {
            h: "Puerto Colón and boat trips",
            p: [
              "Puerto Colón, a few minutes' walk from San Eugenio Bajo, is the main departure point for boats in Costa Adeje. Trips include whale and dolphin watching, catamarans, fishing and jet skis.",
              "Morning trips usually have calmer seas. Bring sun cream, an extra layer and, if you get seasick, take something before boarding.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/experiencias", label: "Activities in Costa Adeje" },
              { href: "/categoria-producto/experiencias", label: "Experiences in Tenerife" },
            ],
          },
          {
            h: "Aqualand",
            p: [
              "Aqualand Costa Adeje, the water park, is in San Eugenio Alto. It has slides, pools and areas for small children, and is a more compact alternative to Siam Park.",
              "Buy tickets ahead in high season and arrive at opening time to do the slides with shorter queues.",
            ],
            links: [
              { href: "/planes-con-ninos-tenerife", label: "Tenerife with kids" },
              { href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Things to do in Tenerife with kids" },
            ],
          },
          {
            h: "Motorbike tours",
            p: [
              "Motorbike tours to Teide and the coast also start in San Eugenio Alto. Teide Moto Experience, a Vengapass partner, is based here.",
              "The ride up to Teide from the south goes through pine forest and the temperature drops a lot. Bring warm clothes even if it's hot on the coast.",
            ],
            links: [
              { href: "/vendors/teide-moto-experience", label: "Teide Moto Experience" },
              { href: "/tenerife/teide", label: "Teide National Park" },
            ],
          },
          {
            h: "Beaches and food",
            p: [
              "The nearest beaches are Torviscas, Playa de El Bobo and Puerto Colón beach. They're sandy, with facilities and sheltered water.",
              "Around Puerto Colón there are restaurants, bars and terraces that stay busy late. For a proper night out, Las Verónicas in Playa de las Américas is a few minutes away.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/restaurantes", label: "Costa Adeje restaurants" },
              { href: "/tenerife/costa-adeje/bebidas", label: "Bars in Costa Adeje" },
              { href: "/que-hacer-en-tenerife-de-noche", label: "Tenerife at night" },
            ],
          },
          {
            h: "Getting there",
            p: [
              "It's about 20 minutes from Tenerife South airport on the TF-1. TITSA buses stop on the main road through the area.",
              "San Eugenio Alto is steep: walking up from the beach is a real climb. With kids or in the heat, take a taxi or drive.",
            ],
            links: [
              { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
              { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
            ],
          },
        ],
        faq: [
          { q: "Where is Aqualand in Costa Adeje?", a: "In San Eugenio Alto, a few minutes' drive from the Costa Adeje beaches." },
          { q: "Where do boat trips leave from in Costa Adeje?", a: "Puerto Colón, next to San Eugenio Bajo." },
          { q: "Can you walk from San Eugenio to the beach?", a: "From San Eugenio Bajo, yes: Torviscas and El Bobo are a few minutes away. From San Eugenio Alto, the way back is uphill." },
          { q: "What is San Eugenio like at night?", a: "Dinner and drinks around Puerto Colón. Las Verónicas in Playa de las Américas is a few minutes away." },
          { q: "Is San Eugenio a good base for a stay?", a: "Yes, if you want everything close: boats at Puerto Colón, Aqualand, calm beaches and the buzz of Las Américas a few minutes away. Pick San Eugenio Bajo to avoid the hills." },
        ],
      },
    },
  },
];

export const getDistrict = (zone: string, slug: string) => districts.find((d) => d.zone === zone && d.slug === slug);
export const districtsOf = (zone: string) => districts.filter((d) => d.zone === zone);

const OTHER: Partial<Record<Lang, ZoneGuidesT>> = { fr: guidesFr, de: guidesDe, it: guidesIt, ru: guidesRu };

function own<T>(inline: { es: T; en: T } | undefined, other: (g: ZoneGuidesT) => T | undefined, lang: Lang): T | undefined {
  if (!inline) return undefined;
  if (lang === "es" || lang === "en") return inline[lang];
  const g = OTHER[lang];
  return g ? other(g) : undefined;
}

/** Guide text of a zone in a language, following the fallback chain (lang → en → es). */
export function zoneGuide(zone: string, lang: Lang): { guide: ZoneGuide; translated: boolean } | undefined {
  const inline = zoneGuides[zone];
  if (!inline) return undefined;
  for (const l of fallbackChain(lang)) {
    const g = own(inline, (o) => o.zones[zone], l);
    if (g) return { guide: g, translated: l === lang };
  }
  return undefined;
}

/** Guide text of a district in a language, following the fallback chain. */
export function districtGuide(d: District, lang: Lang): { guide: ZoneGuide & { h1: string }; translated: boolean } {
  for (const l of fallbackChain(lang)) {
    const g = own(d.guide, (o) => o.districts[`${d.zone}/${d.slug}`], l);
    if (g) return { guide: g, translated: l === lang };
  }
  return { guide: d.guide.es, translated: lang === "es" };
}

/** Languages with their own guide text (zones without a guide count as translated everywhere). */
export const zoneGuideLangs = (zone: string): Lang[] => LANGS.filter((l) => !zoneGuides[zone] || zoneGuide(zone, l)?.translated);
export const districtGuideLangs = (d: District): Lang[] => LANGS.filter((l) => districtGuide(d, l).translated);
