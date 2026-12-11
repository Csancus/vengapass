import type { ZoneGuidesT } from "../../i18n/overlay-types";

// Zone and district guides (fr). Mirrors the English texts in src/lib/data/zone-guides.ts.
export const guides: ZoneGuidesT = {
  zones: {
    "costa-adeje": {
      metaTitle: "Que faire à Costa Adeje : plages, bateaux et restaurants",
      metaDesc: "Que faire à Costa Adeje : plages, sorties en mer depuis Puerto Colón, Siam Park, spas et restaurants. Guide par quartier : La Caleta, El Duque, Fañabé, San Eugenio.",
      lead: "Costa Adeje est la partie la plus calme et la plus soignée du sud. Plages de sable, promenade de bout en bout, et c’est d’ici que partent la plupart des sorties en mer.",
      sections: [
        {
          h: "Que faire à Costa Adeje",
          p: [
            "La promenade du front de mer relie La Caleta, Playa del Duque, Fañabé, Torviscas et Puerto Colón. On la parcourt à pied en une matinée, en piquant une tête en chemin.",
            "Des bateaux partent de Puerto Colón pour observer baleines et dauphins, faire une sortie en catamaran ou pêcher. Siam Park et Aqualand sont à quelques minutes en voiture ou en taxi.",
            "Côté randonnée, le sentier du Barranco del Infierno part du centre d’Adeje. Le nombre de places est limité : réservez à l’avance.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Activités à Costa Adeje" },
            { href: "/tenerife/costa-adeje/bienestar", label: "Spas à Costa Adeje" },
          ],
        },
        {
          h: "Restaurants : où manger",
          p: [
            "Il y a de tout : cuisine canarienne, poisson du jour, cuisine italienne, grillades et terrasses d’hôtel. Les prix sont plus élevés autour de Playa del Duque et baissent un peu vers Torviscas.",
            "Pour du poisson au bord de l’eau, La Caleta est le choix classique. Pour dîner avec vue, choisissez une terrasse face à La Gomera et arrivez avant le coucher du soleil.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Bons plans restaurants à Costa Adeje" },
            { href: "/donde-comer-en-tenerife", label: "Où manger à Tenerife" },
          ],
        },
        {
          h: "Costa Adeje quartier par quartier",
          p: [
            "La Caleta est l’ancien village de pêcheurs. Playa del Duque, le secteur le plus haut de gamme. Fañabé, la longue plage familiale. San Eugenio se trouve à côté de Puerto Colón et d’Aqualand.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio" },
          ],
        },
        {
          h: "Comment y aller et se déplacer",
          p: [
            "L’aéroport de Tenerife Sud est à environ 20 minutes par la TF-1. Depuis Tenerife Nord, comptez environ une heure.",
            "Les bus TITSA (les « guaguas ») relient Costa Adeje à Los Cristianos, Las Américas et Santa Cruz. Sur place, le plus simple est de marcher.",
          ],
        },
      ],
      faq: [
        { q: "Que faire à Costa Adeje avec des enfants ?", a: "Siam Park et Aqualand, les eaux calmes de la plage de Fañabé et une sortie en bateau pour voir les dauphins depuis Puerto Colón." },
        { q: "Que faire gratuitement à Costa Adeje ?", a: "Longer la promenade de La Caleta à Puerto Colón, se baigner sur les plages et regarder le soleil se coucher derrière La Gomera." },
        { q: "Comment est Costa Adeje le soir ?", a: "Surtout des dîners en terrasse face à la mer et un verre autour de Puerto Colón. Pour les discothèques, Las Verónicas à Playa de las Américas est à 10 minutes." },
        { q: "Comment aller à Costa Adeje depuis l’aéroport ?", a: "Depuis Tenerife Sud, comptez environ 20 minutes par la TF-1, en voiture, en taxi ou en bus TITSA." },
      ],
    },

    "los-cristianos": {
      metaTitle: "Que faire à Los Cristianos : plages, bateaux et restaurants",
      metaDesc: "Que faire à Los Cristianos : plage de Las Vistas, ferry pour La Gomera, sorties en mer, plongée et restaurants de poisson. Accès, enfants et soirées.",
      lead: "Los Cristianos était un village de pêcheurs, et le port le rappelle encore. Aujourd’hui, on y trouve deux plages de sable, une promenade animée et le ferry pour La Gomera.",
      sections: [
        {
          h: "Que faire à Los Cristianos",
          p: [
            "La Playa de Las Vistas est large et son eau est calme : idéale en famille. La plage du village, près du port, est plus petite et fréquentée par les habitants.",
            "Les bateaux d’observation des cétacés et le ferry pour La Gomera partent du port ; La Gomera se visite très bien à la journée. Des centres de plongée proposent baptêmes et plongées en bateau.",
            "La promenade continue jusqu’à Playa de las Américas. Sur la Montaña de Guaza, un sentier offre une vue sur toute la côte.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/experiencias", label: "Activités à Los Cristianos" },
            { href: "/planes-con-ninos-tenerife", label: "Tenerife avec des enfants" },
          ],
        },
        {
          h: "Restaurants à Los Cristianos",
          p: [
            "Ici, la spécialité, c’est le poisson et les fruits de mer près du port. Dans les rues derrière le front de mer, on trouve bars à tapas, pizzerias et cuisine internationale à prix plus doux.",
            "Une glace sur la promenade après le déjeuner est presque obligatoire.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/restaurantes", label: "Bons plans restaurants à Los Cristianos" },
            { href: "/tenerife/los-cristianos/dulces", label: "Glaces et douceurs à Los Cristianos" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "L’aéroport de Tenerife Sud est à environ 15 minutes par la TF-1. Depuis la gare routière, les bus TITSA desservent Santa Cruz, Costa Adeje et Los Gigantes.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Que faire à Los Cristianos avec des enfants ?", a: "La plage de Las Vistas, une sortie en bateau pour voir les dauphins et une glace sur la promenade. Siam Park est à environ 10 minutes en voiture." },
        { q: "Peut-on visiter La Gomera à la journée depuis Los Cristianos ?", a: "Oui. Les ferries relient le port de Los Cristianos à San Sebastián de La Gomera. Vérifiez les horaires avant de partir." },
        { q: "Comment est Los Cristianos le soir ?", a: "Dîner sur le front de mer et un verre en terrasse. Pour les discothèques, Las Verónicas à Playa de las Américas est à quelques minutes à pied." },
      ],
    },

    "playa-de-las-americas": {
      metaTitle: "Que faire à Playa de las Américas : sorties et restaurants",
      metaDesc: "Que faire à Playa de las Américas : plages de surf, Las Verónicas, vie nocturne, restaurants et activités en journée. Comment y aller et conseils pour sortir.",
      lead: "Playa de las Américas est le coin le plus animé du sud. Plage et surf le jour ; terrasses, bars à cocktails et discothèques à deux pas de la mer la nuit.",
      sections: [
        {
          h: "En journée",
          p: [
            "La Playa de Troya et la Playa del Camisón sont les plus faciles pour se baigner. Autour d’El Conquistador et de La Izquierda, il y a des vagues et des écoles de surf.",
            "Siam Park est juste à côté, entre Las Américas et Costa Adeje. Les bateaux d’observation des cétacés partent de Los Cristianos et de Puerto Colón.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/experiencias", label: "Activités à Las Américas" },
          ],
        },
        {
          h: "Vie nocturne",
          p: [
            "Las Verónicas, c’est l’enfilade de discothèques et de bars face à la plage. La Golden Mile aligne terrasses et musique live.",
            "Les soirées commencent tard. Beaucoup d’endroits ne se remplissent pas avant 1 h du matin.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/fiesta", label: "Sortir à Playa de las Américas" },
            { href: "/tenerife/playa-de-las-americas/bebidas", label: "Cocktails et rooftops" },
            { href: "/que-hacer-en-tenerife-de-noche", label: "Tenerife la nuit" },
          ],
        },
        {
          h: "Restaurants à Playa de las Américas",
          p: [
            "La plupart des cartes sont internationales et pensées pour les visiteurs. Pour manger canarien, quittez le front de mer de deux rues ou filez à Los Cristianos.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/restaurantes", label: "Bons plans restaurants à Las Américas" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "L’aéroport de Tenerife Sud est à environ 20 minutes par la TF-1. Les bus TITSA s’arrêtent sur l’avenue principale et desservent Santa Cruz et le reste du sud.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Où sortir à Playa de las Américas ?", a: "Las Verónicas est le cœur de la fête, avec discothèques et bars. Dînez d’abord sur une terrasse du front de mer." },
        { q: "Que faire à Playa de las Américas quand il pleut ?", a: "Il pleut rarement dans le sud, mais si c’est le cas, un spa ou une sortie gourmande sont de bonnes options. Retrouvez nos idées pour les jours de pluie." },
        { q: "Peut-on surfer à Playa de las Américas ?", a: "Oui. C’est l’un des spots de surf les plus connus de l’île, avec des écoles pour débutants." },
      ],
    },

    "los-gigantes": {
      metaTitle: "Que faire à Los Gigantes : falaises et cétacés",
      metaDesc: "Que faire à Los Gigantes : sorties en bateau au pied des falaises, observation des baleines et dauphins, Playa de la Arena et Masca. Comment y aller depuis le sud.",
      lead: "Los Gigantes est une petite ville au pied de falaises qui tombent à pic dans la mer. C’est l’un des meilleurs endroits d’Europe pour voir baleines et dauphins.",
      sections: [
        {
          h: "Que faire à Los Gigantes",
          p: [
            "L’incontournable, c’est la sortie en bateau depuis la marina. On voit les falaises d’en bas et, la plupart du temps, des globicéphales et des dauphins qui vivent toute l’année entre Tenerife et La Gomera.",
            "La Playa de la Arena, à Puerto Santiago, est une plage de sable noir qui arbore généralement le pavillon bleu. Le belvédère d’Archipenque offre la vue classique sur les falaises.",
          ],
          links: [
            { href: "/tenerife/los-gigantes/experiencias", label: "Sorties en bateau et activités à Los Gigantes" },
          ],
        },
        {
          h: "Où manger",
          p: [
            "Autour du port, on trouve des restaurants de poisson et des terrasses pour le coucher du soleil. C’est bien plus calme que le reste du sud.",
          ],
          links: [{ href: "/tenerife/los-gigantes/restaurantes", label: "Restaurants à Los Gigantes" }],
        },
        {
          h: "Comment y aller et alentours",
          p: [
            "Comptez environ 30 minutes en voiture depuis Costa Adeje et une quarantaine depuis l’aéroport de Tenerife Sud. Des bus TITSA partent de Los Cristianos et de Playa de las Américas.",
            "Masca, le hameau niché dans son ravin, est à une demi-heure par une route de montagne. Garachico et le nord sont à environ 40 minutes.",
          ],
          links: [
            { href: "/tenerife/garachico", label: "Garachico" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Quand voir des dauphins à Los Gigantes ?", a: "Toute l’année. Globicéphales et grands dauphins vivent ici. La mer est généralement plus calme le matin." },
        { q: "Comment choisir un bateau pour observer les cétacés ?", a: "Choisissez un opérateur avec le label d’observation responsable : il respecte les distances et les temps d’approche." },
        { q: "Que faire à Los Gigantes avec des enfants ?", a: "Une courte sortie en bateau, la Playa de la Arena et les piscines d’eau de mer près du port." },
      ],
    },

    "el-medano": {
      metaTitle: "Que faire à El Médano : kitesurf, plages et Montaña Roja",
      metaDesc: "Que faire à El Médano : kitesurf et planche à voile, Montaña Roja, plage de La Tejita et terrasses décontractées. À 10 minutes de l’aéroport de Tenerife Sud.",
      lead: "El Médano est une ville balnéaire où le vent souffle presque tous les jours. Ambiance jeune, beaucoup de sports nautiques et moins de grands hôtels que dans le reste du sud.",
      sections: [
        {
          h: "Que faire à El Médano",
          p: [
            "C’est l’un des meilleurs spots d’Europe pour le kitesurf et la planche à voile. Des écoles proposent des cours pour débutants et louent le matériel.",
            "La Montaña Roja est une réserve naturelle avec un court sentier jusqu’au sommet. De l’autre côté s’étend La Tejita, une longue plage peu construite.",
          ],
          links: [{ href: "/tenerife/el-medano/experiencias", label: "Activités à El Médano" }],
        },
        {
          h: "Manger et boire un verre",
          p: [
            "La place et le front de mer regorgent de terrasses, de cafés et d’adresses simples. Ambiance décontractée, avec beaucoup d’habitants et de surfeurs.",
          ],
          links: [
            { href: "/tenerife/el-medano/restaurantes", label: "Restaurants à El Médano" },
            { href: "/tenerife/el-medano/bebidas", label: "Bars à El Médano" },
          ],
        },
        {
          h: "Comment y aller et conseils",
          p: [
            "El Médano est à environ 10 minutes de l’aéroport de Tenerife Sud et à 25 de Los Cristianos. Les bus TITSA le relient à Santa Cruz et au sud.",
            "Le vent se lève surtout l’après-midi. Pour une journée de plage au calme, venez le matin ou essayez La Tejita un jour sans vent.",
          ],
          links: [{ href: "/tenerife/los-cristianos", label: "Los Cristianos" }],
        },
      ],
      faq: [
        { q: "Que faire à El Médano si on ne fait pas de kitesurf ?", a: "Monter à la Montaña Roja, se baigner à La Tejita et passer l’après-midi aux terrasses de la place." },
        { q: "Y a-t-il beaucoup de vent à El Médano ?", a: "Oui, presque toute l’année, surtout l’après-midi. C’est pour cela que kitesurfeurs et véliplanchistes l’adorent." },
        { q: "Comment aller à El Médano ?", a: "Environ 10 minutes en voiture depuis l’aéroport de Tenerife Sud par la TF-1. Des bus TITSA y vont aussi." },
      ],
    },

    teide: {
      metaTitle: "Que faire au Teide : téléphérique, randonnées et étoiles",
      metaDesc: "Que faire dans le parc national du Teide : téléphérique, Roques de García, excursions, routes à moto et observation des étoiles. Comment monter et quoi emporter.",
      lead: "Le Teide culmine à 3 715 mètres : c’est le plus haut sommet d’Espagne. Son parc national, classé au patrimoine mondial de l’UNESCO, se visite en une demi-journée ou une journée.",
      sections: [
        {
          h: "Que faire au Teide",
          p: [
            "Le téléphérique vous mène près du sommet. Pour aller tout en haut à pied, il faut un permis gratuit du parc, souvent complet des semaines à l’avance.",
            "Aux Roques de García, un court sentier en boucle offre les vues les plus célèbres du parc. D’autres sentiers balisés conviennent à tous les niveaux.",
            "La nuit, le ciel est l’un des plus purs d’Europe. Des sorties guidées permettent d’observer les étoiles au télescope.",
          ],
          links: [
            { href: "/tenerife/teide/experiencias", label: "Excursions au Teide" },
            { href: "/blog/subir-al-teide-en-moto-guia", label: "Monter au Teide à moto" },
          ],
        },
        {
          h: "Comment monter",
          p: [
            "Quatre routes y mènent : la TF-21 depuis La Orotava et depuis Vilaflor, la TF-24 depuis La Esperanza et la TF-38 depuis Chío. Depuis le sud, comptez environ une heure.",
            "TITSA assure un bus par jour vers le parc depuis le sud et un autre depuis Puerto de la Cruz. Vérifiez bien les horaires : les passages sont rares.",
          ],
        },
        {
          h: "Conseils",
          p: [
            "Prenez une veste même s’il fait chaud sur la côte. Là-haut, il peut faire 15 degrés de moins, avec du vent. Crème solaire et eau, toujours.",
            "Partez tôt : moins de voitures, stationnement plus facile et plus belle lumière. Le téléphérique s’arrête par vent fort : vérifiez le jour même.",
          ],
          links: [{ href: "/tenerife/la-orotava", label: "La Orotava, porte nord du Teide" }],
        },
      ],
      faq: [
        { q: "Faut-il un permis pour monter au Teide ?", a: "Seulement pour le dernier tronçon jusqu’au cratère. Il est gratuit et se demande sur le site des Parcs nationaux." },
        { q: "Que faire au Teide en une journée ?", a: "Téléphérique le matin, sentier des Roques de García, puis descente par une autre route pour varier les paysages." },
        { q: "Peut-on observer les étoiles au Teide ?", a: "Oui. Des sorties nocturnes guidées sont proposées, avec télescope. Prévoyez des vêtements d’hiver." },
        { q: "Combien de temps pour monter au Teide depuis Costa Adeje ?", a: "Environ une heure en voiture par Vilaflor, via la TF-51 et la TF-21." },
      ],
    },

    "puerto-de-la-cruz": {
      metaTitle: "Que faire à Puerto de la Cruz : Lago Martiánez et plus",
      metaDesc: "Que faire à Puerto de la Cruz : Lago Martiánez, Playa Jardín, vieille ville, Loro Parque et cuisine canarienne. Idées par temps de pluie, soirées et accès.",
      lead: "Puerto de la Cruz est la station classique du nord. Une vieille ville, des piscines d’eau de mer, un climat plus frais et des paysages plus verts que dans le sud.",
      sections: [
        {
          h: "Que faire à Puerto de la Cruz",
          p: [
            "Le Lago Martiánez est un complexe de piscines d’eau de mer conçu par César Manrique. La Playa Jardín est une plage de sable noir entourée de jardins.",
            "La vieille ville, ce sont des rues bordées de maisons canariennes, la Plaza del Charco et un petit port de pêche. Loro Parque se trouve en bordure de la ville.",
          ],
          links: [{ href: "/tenerife/puerto-de-la-cruz/experiencias", label: "Que faire à Puerto de la Cruz" }],
        },
        {
          h: "Où manger",
          p: [
            "On mange ici plus canarien que dans le sud : papas arrugadas (pommes de terre ridées), mojo, poisson et chèvre. Les guachinches de la vallée de La Orotava sont à 15 minutes.",
          ],
          links: [
            { href: "/tenerife/puerto-de-la-cruz/restaurantes", label: "Restaurants à Puerto de la Cruz" },
            { href: "/blog/mejores-guachinches-tenerife-por-zonas", label: "Qu’est-ce qu’un guachinche ?" },
          ],
        },
        {
          h: "Quand il pleut",
          p: [
            "Le nord est plus nuageux que le sud. Par temps gris, un spa, un massage ou une dégustation de vins dans la vallée sont de bonnes idées.",
          ],
          links: [
            { href: "/tenerife/puerto-de-la-cruz/bienestar", label: "Spa et massages à Puerto de la Cruz" },
            { href: "/que-hacer-en-tenerife-cuando-llueve", label: "Que faire à Tenerife quand il pleut" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "L’aéroport de Tenerife Nord est à environ 25 minutes par la TF-5. Depuis Tenerife Sud, comptez environ une heure et quart. Les bus TITSA desservent souvent Santa Cruz et La Orotava.",
          ],
          links: [
            { href: "/tenerife/la-orotava", label: "La Orotava" },
            { href: "/tenerife/garachico", label: "Garachico" },
          ],
        },
      ],
      faq: [
        { q: "Que faire à Puerto de la Cruz quand il pleut ?", a: "Un spa ou un massage, un musée, une dégustation de vins dans la vallée, ou Loro Parque, qui a des espaces couverts." },
        { q: "Comment est Puerto de la Cruz le soir ?", a: "Dîner dans la vieille ville et un verre autour de la Plaza del Charco. L’ambiance est détendue plutôt que festive." },
        { q: "Que voir à Puerto de la Cruz en une journée ?", a: "Le Lago Martiánez, la promenade jusqu’au port, la vieille ville et le coucher du soleil à la Playa Jardín." },
      ],
    },

    "la-orotava": {
      metaTitle: "Que faire à La Orotava : vieille ville, guachinches, vin",
      metaDesc: "Que faire à La Orotava : Casa de los Balcones, centre historique, guachinches et caves de la vallée. Comment y aller et l’associer à une visite du Teide.",
      lead: "La Orotava est une ville historique au cœur de la vallée la plus verte de Tenerife. Balcons en bois et églises en ville, vignes et guachinches tout autour.",
      sections: [
        {
          h: "Que voir à La Orotava",
          p: [
            "La vieille ville se découvre à pied. La Casa de los Balcones est l’étape la plus connue, avec son patio et ses balcons sculptés en bois de pin.",
            "Les Jardines Victoria dominent la vallée et la mer. À la Fête-Dieu (Corpus Christi), les rues se couvrent de tapis de fleurs et de terre volcanique.",
          ],
        },
        {
          h: "Guachinches et vin",
          p: [
            "La vallée regorge de guachinches : des maisons de viticulteurs qui vendent leur propre vin avec quelques plats faits maison. Au menu : ragoût de chèvre, côtes de porc avec pommes de terre et épi de maïs, fromage grillé.",
            "Certaines caves proposent aussi des visites et des dégustations de vins de l’appellation Valle de La Orotava.",
          ],
          links: [
            { href: "/tenerife/la-orotava/restaurantes", label: "Restaurants et guachinches à La Orotava" },
            { href: "/tenerife/la-orotava/bebidas", label: "Dégustations de vin à La Orotava" },
            { href: "/blog/mejores-guachinches-tenerife-por-zonas", label: "Guide des guachinches" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "La Orotava est à 10 minutes de Puerto de la Cruz et à environ 25 de l’aéroport de Tenerife Nord. C’est ici que commence la TF-21, la route nord qui monte au Teide.",
            "Se garer dans la vieille ville relève du défi. Laissez la voiture en périphérie et montez à pied.",
          ],
          links: [
            { href: "/tenerife/teide", label: "Parc national du Teide" },
            { href: "/tenerife/puerto-de-la-cruz", label: "Puerto de la Cruz" },
          ],
        },
      ],
      faq: [
        { q: "Que voir à La Orotava en une matinée ?", a: "La Casa de los Balcones, l’église de la Concepción, les Jardines Victoria et une balade dans les ruelles de la vieille ville." },
        { q: "Qu’est-ce qu’un guachinche ?", a: "Un lieu où un viticulteur vend son propre vin avec une cuisine maison. On en trouve surtout dans le nord de Tenerife." },
        { q: "Peut-on combiner La Orotava et le Teide ?", a: "Oui. La TF-21 monte de La Orotava au parc national en 45 minutes environ." },
      ],
    },

    garachico: {
      metaTitle: "Que faire à Garachico : El Caletón et la vieille ville",
      metaDesc: "Que faire à Garachico : piscines naturelles d’El Caletón, centre historique, Castillo de San Miguel et le dragonnier d’Icod tout près. Accès et meilleure saison.",
      lead: "Garachico était le grand port de Tenerife jusqu’à ce qu’une éruption l’ensevelisse sous la lave en 1706. C’est aujourd’hui un village paisible avec piscines naturelles et centre historique.",
      sections: [
        {
          h: "Que faire à Garachico",
          p: [
            "El Caletón, ce sont des piscines naturelles formées par la lave. Par mer calme, on se baigne entre les roches volcaniques. Par forte houle, elles sont fermées : renseignez-vous avant.",
            "La vieille ville abrite des places, des couvents et le Castillo de San Miguel, qui a résisté à l’éruption. Le Roque de Garachico se dresse juste au large.",
          ],
        },
        {
          h: "Aux alentours",
          p: [
            "Icod de los Vinos, avec son dragonnier millénaire, est à 10 minutes. La route d’El Tanque monte vers Masca et Los Gigantes.",
          ],
          links: [
            { href: "/tenerife/los-gigantes", label: "Los Gigantes" },
            { href: "/tenerife/puerto-de-la-cruz", label: "Puerto de la Cruz" },
            { href: "/categoria-producto/experiencias", label: "Circuits et excursions à Tenerife" },
          ],
        },
        {
          h: "Manger et y aller",
          p: [
            "On trouve des restaurants de poisson et de cuisine canarienne dans la vieille ville et le long du front de mer.",
            "Garachico est à environ 30 minutes de Puerto de la Cruz par la TF-5 et la TF-42, et à 45 minutes environ de l’aéroport de Tenerife Nord. Des bus TITSA partent de Puerto de la Cruz et d’Icod.",
          ],
          links: [{ href: "/tenerife/garachico/restaurantes", label: "Restaurants à Garachico" }],
        },
      ],
      faq: [
        { q: "Peut-on se baigner à El Caletón toute l’année ?", a: "Cela dépend de la mer. L’accès est fermé par gros temps. L’été est généralement plus calme." },
        { q: "Que voir près de Garachico ?", a: "Le dragonnier millénaire d’Icod de los Vinos, Masca et, un peu plus loin, Puerto de la Cruz." },
        { q: "Garachico vaut-il une excursion à la journée ?", a: "Oui. Une demi-journée suffit pour la vieille ville et El Caletón. Ajoutez Icod pour compléter la journée." },
      ],
    },

    "santa-cruz-de-tenerife": {
      metaTitle: "Que faire à Santa Cruz de Tenerife : marché et plage",
      metaDesc: "Que faire à Santa Cruz de Tenerife : marché Nuestra Señora de África, Las Teresitas, Auditorio, tapas et shopping. Idées gratuites, en famille et le soir.",
      lead: "Santa Cruz est la capitale de l’île. Une ville où l’on se promène, mange bien et fait du shopping, avec la plage de Las Teresitas à dix minutes.",
      sections: [
        {
          h: "Que faire à Santa Cruz",
          p: [
            "Le Mercado de Nuestra Señora de África est l’endroit idéal pour découvrir les produits canariens et boire un verre aux étals. Le Parque García Sanabria est le grand parc du centre.",
            "L’Auditorio de Tenerife, au bord de la mer, est le bâtiment le plus photographié de la ville. Les boutiques se concentrent dans les rues piétonnes du centre.",
            "Las Teresitas, à San Andrés, est une plage de sable doré aux eaux calmes, à une dizaine de minutes en voiture ou en bus.",
          ],
          links: [{ href: "/tenerife/santa-cruz-de-tenerife/experiencias", label: "Que faire à Santa Cruz" }],
        },
        {
          h: "Manger et sortir",
          p: [
            "La Calle La Noria et les rues autour du marché regorgent de gastrobars et de bars à tapas. Parfait pour les tapas et les menus du midi en semaine.",
            "En février, place au Carnaval, l’un des plus grands du monde. La ville est alors bondée : réservez à l’avance.",
          ],
          links: [
            { href: "/tenerife/santa-cruz-de-tenerife/restaurantes", label: "Restaurants à Santa Cruz" },
            { href: "/tenerife/santa-cruz-de-tenerife/bebidas", label: "Bars et cocktails à Santa Cruz" },
          ],
        },
        {
          h: "Comment y aller et se déplacer",
          p: [
            "L’aéroport de Tenerife Nord est à environ 15 minutes. Depuis Tenerife Sud, comptez environ 45 minutes par la TF-1.",
            "Le tramway relie Santa Cruz à La Laguna. La gare routière dessert toute l’île.",
          ],
          links: [
            { href: "/tenerife/la-laguna", label: "La Laguna" },
            { href: "/tenerife/anaga", label: "Anaga" },
          ],
        },
      ],
      faq: [
        { q: "Que faire gratuitement à Santa Cruz de Tenerife ?", a: "Se promener dans le centre et au Parque García Sanabria, admirer l’Auditorio de l’extérieur et se baigner à Las Teresitas." },
        { q: "Que faire à Santa Cruz avec des enfants ?", a: "Las Teresitas, le Parque García Sanabria et le Musée de la Nature et de l’Archéologie." },
        { q: "Comment passer une journée à Santa Cruz ?", a: "Le marché le matin, le centre et l’Auditorio à midi, et l’après-midi à la plage de Las Teresitas." },
      ],
    },

    "la-laguna": {
      metaTitle: "Que faire à La Laguna : vieille ville UNESCO, tapas, soirées",
      metaDesc: "Que faire à San Cristóbal de La Laguna : vieille ville classée UNESCO, tapas, cafés, vie nocturne étudiante et porte d’entrée d’Anaga. Y aller en tramway.",
      lead: "La Laguna est classée au patrimoine mondial de l’UNESCO depuis 1999. Une ville universitaire aux rues piétonnes, pleine de cafés et très animée le soir.",
      sections: [
        {
          h: "Que voir à La Laguna",
          p: [
            "La vieille ville a conservé son plan d’origine. On s’y promène sans voitures, dans des rues comme Herradores, San Agustín ou Obispo Rey Redondo.",
            "La cathédrale, l’église de la Concepción et les maisons à patio se visitent à pied en deux heures environ.",
          ],
          links: [{ href: "/tenerife/la-laguna/experiencias", label: "Que faire à La Laguna" }],
        },
        {
          h: "Tapas, cafés et soirées",
          p: [
            "C’est la meilleure ville de l’île pour les tapas. Bars traditionnels et nouvelles adresses se partagent les mêmes rues.",
            "Les pâtisseries et cafés du centre sont très appréciés des habitants. Le soir, le quartier des bars près de la vieille ville se remplit d’étudiants, surtout le jeudi et le week-end.",
          ],
          links: [
            { href: "/tenerife/la-laguna/restaurantes", label: "Restaurants à La Laguna" },
            { href: "/tenerife/la-laguna/dulces", label: "Pâtisseries et cafés à La Laguna" },
            { href: "/tenerife/la-laguna/fiesta", label: "Sortir à La Laguna" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "L’aéroport de Tenerife Nord se trouve sur la commune, à une dizaine de minutes. Le tramway monte depuis Santa Cruz en 40 minutes environ.",
            "Prenez une veste : La Laguna est à plus de 500 mètres d’altitude et il y fait généralement plus frais que sur la côte.",
          ],
          links: [
            { href: "/tenerife/anaga", label: "Anaga" },
            { href: "/tenerife/santa-cruz-de-tenerife", label: "Santa Cruz de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "Que faire à La Laguna aujourd’hui ?", a: "Flâner dans la vieille ville, prendre des tapas dans un bar traditionnel et, si vous avez une voiture, monter à Anaga l’après-midi." },
        { q: "Que faire à La Laguna avec des enfants ?", a: "Le Musée de la Science et du Cosmos, la vieille ville piétonne et une courte excursion à Anaga." },
        { q: "Comment aller à La Laguna depuis Santa Cruz ?", a: "En tramway, ou en voiture par la TF-5 en 15 minutes environ." },
      ],
    },

    anaga: {
      metaTitle: "Que faire à Anaga : randonnées, belvédères et Taganana",
      metaDesc: "Que faire à Anaga : forêt de laurisylve, Cruz del Carmen, Taganana, Roque de las Bodegas et belvédères. Sentiers, accès et conseils pour la route.",
      lead: "Anaga est un massif montagneux au nord-est de l’île, réserve de biosphère depuis 2015. Forêt de laurisylve, hameaux et plages de sable noir.",
      sections: [
        {
          h: "Que faire à Anaga",
          p: [
            "À Cruz del Carmen, vous trouverez un centre d’accueil des visiteurs, un belvédère et le Sendero de los Sentidos, un court sentier forestier accessible à tous.",
            "Taganana est un village du versant nord, avec ses maisons blanches et ses vignes. En contrebas se trouvent les plages de Roque de las Bodegas et de Benijo, où les vagues sont fortes.",
            "Le belvédère du Pico del Inglés offre une vue sur les deux côtés de l’île quand les nuages se lèvent.",
          ],
          links: [{ href: "/tenerife/anaga/experiencias", label: "Sentiers et excursions à Anaga" }],
        },
        {
          h: "Manger à Anaga",
          p: [
            "À Taganana et Roque de las Bodegas, de petites adresses simples servent du poisson et des plats canariens. Certaines ferment en semaine : renseignez-vous avant d’y aller.",
          ],
        },
        {
          h: "Comment y aller et conseils",
          p: [
            "On monte depuis La Laguna par la TF-12. Cruz del Carmen est à une vingtaine de minutes. Des bus TITSA partent de La Laguna et de Santa Cruz, mais ils sont peu fréquents.",
            "Les routes sont étroites et sinueuses. Roulez lentement, prévoyez une petite laine et attendez-vous à du brouillard dans la forêt.",
          ],
          links: [
            { href: "/tenerife/la-laguna", label: "La Laguna" },
            { href: "/tenerife/santa-cruz-de-tenerife", label: "Santa Cruz de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "Quelle est la randonnée la plus facile à Anaga ?", a: "Le Sendero de los Sentidos, à Cruz del Carmen. Il est court, balisé et adapté aux enfants." },
        { q: "Peut-on visiter Anaga sans voiture ?", a: "Oui, en bus TITSA depuis La Laguna ou Santa Cruz, mais il n’y en a que quelques-uns par jour. Vérifiez les horaires." },
        { q: "Peut-on se baigner sur les plages d’Anaga ?", a: "Benijo et Roque de las Bodegas sont battues par de fortes vagues. Baignez-vous uniquement quand la mer est calme." },
      ],
    },
  },
  districts: {
    "costa-adeje/la-caleta": {
      h1: "Que faire à La Caleta (Costa Adeje)",
      metaTitle: "Que faire à La Caleta, Costa Adeje : criques et poisson",
      metaDesc: "Que faire à La Caleta, Costa Adeje : ancien village de pêcheurs, restaurants de poisson, criques, balade jusqu’à Playa del Duque et coucher de soleil sur La Gomera.",
      lead: "La Caleta est l’ancien village de pêcheurs à l’extrémité nord de Costa Adeje. Petit, au bord de l’eau, et réputé pour ses dîners de poisson face à La Gomera.",
      sections: [
        {
          h: "Que faire à La Caleta",
          p: [
            "Une petite crique borde le village et, en longeant la côte vers le nord, un sentier mène à la plage de Diego Hernández, accessible uniquement à pied.",
            "Vers le sud, la promenade mène à Playa del Duque en 15 minutes de marche environ.",
          ],
          links: [{ href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" }],
        },
        {
          h: "Manger à La Caleta",
          p: [
            "C’est le coin de Costa Adeje qui compte le plus de restaurants de poisson et de fruits de mer au bord de l’eau. Les terrasses se remplissent au coucher du soleil : réservez.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Bons plans restaurants à Costa Adeje" },
            { href: "/planes-en-pareja-tenerife", label: "Tenerife en couple" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "La Caleta est à environ 25 minutes de l’aéroport de Tenerife Sud par la TF-1. Les bus TITSA s’arrêtent dans le haut du village. Depuis le reste de Costa Adeje, on y va facilement à pied par la promenade.",
          ],
          links: [{ href: "/tenerife/costa-adeje", label: "Guide de Costa Adeje" }],
        },
      ],
      faq: [
        { q: "Que faire à La Caleta ?", a: "Se baigner dans la crique, marcher le long de la côte et dîner de poisson face à la mer au coucher du soleil." },
        { q: "Peut-on aller à pied de La Caleta à Playa del Duque ?", a: "Oui, par la promenade, en 15 minutes environ." },
        { q: "La Caleta est-elle idéale pour un séjour en couple ?", a: "Oui. C’est calme, et un dîner en bord de mer y est un grand classique en amoureux." },
      ],
    },

    "costa-adeje/playa-del-duque": {
      h1: "Que faire à Playa del Duque (Costa Adeje)",
      metaTitle: "Que faire à Playa del Duque : plage, spa et restaurants",
      metaDesc: "Que faire à Playa del Duque, Costa Adeje : plage de sable doré, promenade, spas d’hôtel, shopping et restaurants avec vue. Comment y aller et conseils.",
      lead: "Playa del Duque est le secteur le plus soigné de Costa Adeje. Sable doré, grands hôtels, promenade en bord de mer et le centre commercial Plaza del Duque.",
      sections: [
        {
          h: "Que faire à Playa del Duque",
          p: [
            "Sable clair, transats et eau calme presque toute l’année : la plage a tout pour plaire. La promenade rejoint La Caleta au nord et Fañabé au sud.",
            "Beaucoup d’hôtels du secteur ouvrent leur spa aux clients extérieurs. Parfait pour un après-midi nuageux.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/bienestar", label: "Spas à Costa Adeje" },
            { href: "/spa-tenerife", label: "Bons plans spa à Tenerife" },
          ],
        },
        {
          h: "Manger et faire du shopping",
          p: [
            "Sur la promenade et à Plaza del Duque, on trouve des restaurants avec terrasse et des boutiques. C’est le secteur le plus cher du sud. Pour manger moins cher, marchez vers Fañabé ou Torviscas.",
          ],
          links: [{ href: "/tenerife/costa-adeje/restaurantes", label: "Restaurants à Costa Adeje" }],
        },
        {
          h: "Comment y aller",
          p: [
            "Playa del Duque est à environ 20 minutes de l’aéroport de Tenerife Sud. Les bus TITSA s’arrêtent sur l’avenue principale, et il y a un parking public près de la plage, vite complet.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
          ],
        },
      ],
      faq: [
        { q: "Playa del Duque est-elle adaptée aux enfants ?", a: "Oui. L’eau est généralement calme et la plage est bien équipée. Fañabé, juste à côté, est encore plus familiale." },
        { q: "Où se garer à Playa del Duque ?", a: "Il y a un parking public près de la plage et autour de la zone commerciale. En haute saison, il est vite complet." },
        { q: "Que faire à Playa del Duque par temps nuageux ?", a: "Un circuit spa, une balade jusqu’à La Caleta ou du shopping à Plaza del Duque." },
      ],
    },

    "costa-adeje/fanabe": {
      h1: "Que faire à Fañabé (Costa Adeje)",
      metaTitle: "Que faire à Fañabé, Costa Adeje : plage et sorties en famille",
      metaDesc: "Que faire à Fañabé, Costa Adeje : longue plage de sable, promenade en bord de mer, sports nautiques, Siam Park tout près et restaurants pour tous les budgets.",
      lead: "Fañabé est la longue plage au centre de Costa Adeje. Sable, promenade, hôtels familiaux et terrasses pour tous les budgets.",
      sections: [
        {
          h: "Que faire à Fañabé",
          p: [
            "La plage est large, avec transats, maîtres-nageurs en saison et une eau abritée par des digues. C’est l’une des plages les plus pratiques du sud quand on voyage avec des enfants.",
            "Sur la plage, on peut généralement louer kayaks et paddles, entre autres activités. Siam Park est à quelques minutes en voiture.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Activités à Costa Adeje" },
            { href: "/planes-con-ninos-tenerife", label: "Tenerife avec des enfants" },
          ],
        },
        {
          h: "Manger à Fañabé",
          p: [
            "Sur la promenade et dans les centres commerciaux juste derrière, il y a de tout : cuisine canarienne, italienne, grillades et restauration rapide. Un peu moins cher qu’à Playa del Duque.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurants à Costa Adeje" },
            { href: "/tenerife/costa-adeje/dulces", label: "Glaces et douceurs à Costa Adeje" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "Fañabé est à environ 20 minutes de l’aéroport de Tenerife Sud. Les bus TITSA s’arrêtent sur l’avenue principale. Par la promenade, on rejoint à pied Playa del Duque ou Torviscas et Puerto Colón.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio" },
          ],
        },
      ],
      faq: [
        { q: "Fañabé est-elle une bonne plage pour les enfants ?", a: "Oui. C’est une plage de sable, abritée et surveillée en saison." },
        { q: "Qu’y a-t-il près de Fañabé ?", a: "Playa del Duque au nord, Torviscas et Puerto Colón au sud, et Siam Park à quelques minutes en voiture." },
        { q: "Peut-on faire des sports nautiques à Fañabé ?", a: "Oui, on peut généralement louer kayaks et paddles sur la plage. Bateaux et jet-skis partent de Puerto Colón." },
      ],
    },

    "costa-adeje/san-eugenio": {
      h1: "Que faire à San Eugenio (Costa Adeje)",
      metaTitle: "Que faire à San Eugenio, Costa Adeje : Aqualand et bateaux",
      metaDesc: "Que faire à San Eugenio, Costa Adeje : Aqualand, sorties en mer depuis Puerto Colón, balades à moto depuis San Eugenio Alto, plages proches et où manger.",
      lead: "San Eugenio se trouve entre Torviscas et Playa de las Américas. San Eugenio Bajo est au bord de la mer, près de Puerto Colón ; San Eugenio Alto monte vers l’intérieur, jusqu’à Aqualand.",
      sections: [
        {
          h: "Que faire à San Eugenio",
          p: [
            "Aqualand Costa Adeje, le parc aquatique, est à San Eugenio Alto. Puerto Colón, à quelques minutes à pied, est le point de départ des bateaux d’observation des cétacés, des catamarans et des jet-skis.",
            "Des balades à moto vers le Teide et la côte partent aussi de San Eugenio Alto. Teide Moto Experience, partenaire de Vengapass, y a sa base.",
          ],
          links: [
            { href: "/vendors/teide-moto-experience", label: "Teide Moto Experience" },
            { href: "/tenerife/costa-adeje/experiencias", label: "Activités à Costa Adeje" },
          ],
        },
        {
          h: "Plages et restaurants",
          p: [
            "Les plages les plus proches sont Torviscas et la Playa de El Bobo. Autour de Puerto Colón, restaurants, bars et terrasses restent animés jusque tard.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurants à Costa Adeje" },
            { href: "/tenerife/costa-adeje/bebidas", label: "Bars à Costa Adeje" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "San Eugenio est à environ 20 minutes de l’aéroport de Tenerife Sud par la TF-1. San Eugenio Alto est très pentu : remonter à pied depuis la plage, c’est une vraie montée.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
          ],
        },
      ],
      faq: [
        { q: "Où se trouve Aqualand à Costa Adeje ?", a: "À San Eugenio Alto, à quelques minutes en voiture des plages de Costa Adeje." },
        { q: "D’où partent les sorties en mer à Costa Adeje ?", a: "De Puerto Colón, à côté de San Eugenio Bajo." },
        { q: "Comment est San Eugenio le soir ?", a: "Dîner et un verre autour de Puerto Colón. Las Verónicas, à Playa de las Américas, est à quelques minutes." },
      ],
    },
  },
};
