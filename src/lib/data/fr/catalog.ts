import type { CatalogT } from "../../i18n/overlay-types";

// Catalogue overlay (fr). Mirrors src/lib/data/en/catalog.ts; missing entries fall back to English.

const motoConditionsFr = [
  "Présentez-vous 15 minutes avant le départ.",
  "Le permis de conduire original et une pièce d’identité sont obligatoires.",
  "Chaussures fermées et tenue confortable recommandées.",
  "Le guide peut modifier l’itinéraire pour des raisons de sécurité ou de météo.",
  "Sous réserve de disponibilité.",
  "Annulation gratuite jusqu’à 24 heures avant.",
];
const motoReqFr = [
  "Permis de conduire valide (A2 ou A selon la moto).",
  "Âge minimum : 21 ans.",
  "Au moins 2 ans d’expérience de conduite à moto.",
  "Carte d’identité ou passeport.",
];
const tourIncludesFr = [
  "Moto premium (Voge 525 DSX ou Voge 900 DSX selon votre réservation)",
  "Casque homologué, blouson et gants",
  "Carburant",
  "Guide local",
  "Boisson et en-cas pendant la balade",
  "Arrêts photo",
  "Assurance de base et assistance",
  "Souvenir Teide Moto Experience",
];
const rentalIncludesFr = [
  "Casque homologué",
  "Assurance de base",
  "Assistance routière",
  "Moto révisée",
  "Service personnalisé",
];
const rentalExtrasFr = ["Blouson : 5 €/jour", "Gants : 3 €/jour"];
const rentalConditionsFr = [
  "Présentez-vous 15 minutes avant l’heure convenue.",
  "Munissez-vous de votre permis de conduire original et d’une pièce d’identité.",
  "La moto est remise avec le plein et doit être rendue avec le plein.",
  "La conduite hors route est interdite.",
];

const stdFr = (extra: string[] = []) => [
  "Réservation obligatoire à l’avance, en indiquant votre numéro de commande.",
  "Présentez le code ou le QR code du bon sur place.",
  "Valable 90 jours à compter de l’achat.",
  ...extra,
];

export const catalog: CatalogT = {
  categories: {
    restaurantes: {
      label: "Restos",
      name: "Restaurants",
      seoTitle: "Restaurants à Tenerife : bons plans jusqu’à -40 %",
      h1: "Offres restaurants à Tenerife",
      intro:
        "Menus dégustation, dîners face à la mer, tapas et brunchs à prix doux. Achetez le bon, réservez votre table et payez moins sur place.",
    },
    bebidas: {
      label: "Boissons",
      name: "Boissons et cocktails",
      seoTitle: "Cocktails et dégustations de vin à Tenerife en promo",
      h1: "Cocktails, vins et dégustations à Tenerife",
      intro:
        "Rooftops, caves et bars à cocktails aux quatre coins de l’île. Des bons pour l’apéro au coucher du soleil, des dégustations de vins canariens et des happy hours.",
    },
    dulces: {
      label: "Douceurs",
      name: "Douceurs et cafés",
      seoTitle: "Pâtisseries, glaciers et cafés à Tenerife : bons plans",
      h1: "Douceurs, cafés et goûters à Tenerife",
      intro:
        "Gâteaux, glaces artisanales, petits-déjeuners et goûters dans les meilleures pâtisseries et les cafés les plus sympas de l’île.",
    },
    experiencias: {
      label: "Expériences",
      name: "Expériences et activités",
      seoTitle: "Activités à Tenerife en promo : excursions, moto et mer",
      h1: "Activités et expériences à Tenerife en promo",
      intro:
        "Excursions au Teide, balades à moto, plongée, sorties en bateau et observation des baleines et des dauphins. Partez avec des guides locaux, à prix réduit.",
    },
    bienestar: {
      label: "Bien-être",
      name: "Spa et bien-être",
      seoTitle: "Bien-être à Tenerife : massages et détente en promo",
      h1: "Offres bien-être à Tenerife",
      intro:
        "Circuits spa, massages en duo et soins de beauté dans les spas d’hôtel et les centres de bien-être de l’île, à prix réduit.",
    },
    fiesta: {
      label: "Sorties",
      name: "Vie nocturne et fête",
      seoTitle: "Sortir à Tenerife : clubs et tables VIP en promo",
      h1: "Vie nocturne à Tenerife",
      intro:
        "Entrées en club, tables VIP et verres à Las Américas, Santa Cruz et La Laguna. De quoi faire la fête sans payer le prix fort.",
    },
  },
  zones: {
    "costa-adeje": {
      intro:
        "Hôtels, plages calmes et quelques-unes des meilleures tables du sud. De nombreuses excursions vers le Teide et en mer partent d’ici.",
      highlights: ["Playa del Duque", "La Caleta", "Siam Park à proximité", "Départs en bateau depuis Puerto Colón"],
    },
    "los-cristianos": {
      intro:
        "Un ancien village de pêcheurs avec sa promenade en bord de mer, ses ferries pour La Gomera et ses terrasses animées. Parfait pour le poisson frais et les sorties en mer.",
      highlights: ["Promenade du front de mer", "Plage de Las Vistas", "Ferry pour La Gomera"],
    },
    "playa-de-las-americas": {
      intro:
        "Le quartier le plus festif de l’île. Terrasses, bars à cocktails et clubs à deux pas de la plage.",
      highlights: ["Las Verónicas", "Golden Mile", "Playa de Troya"],
    },
    "los-gigantes": {
      intro:
        "Des falaises de 600 mètres qui tombent à pic dans l’océan. L’endroit rêvé pour observer dauphins et globicéphales en bateau.",
      highlights: ["Falaises", "Observation des baleines et dauphins", "Puerto Santiago"],
    },
    "el-medano": {
      intro:
        "Un vent régulier qui fait le bonheur des kitesurfeurs et des véliplanchistes. Une ambiance jeune et décontractée au pied de la Montaña Roja.",
      highlights: ["Kitesurf", "Montaña Roja", "Plage de La Tejita"],
    },
    teide: {
      intro:
        "Le plus haut volcan d’Espagne, classé au patrimoine mondial de l’UNESCO. Balades à moto, excursions guidées et observation des étoiles.",
      highlights: ["Téléphérique", "Roques de García", "Observation des étoiles"],
    },
    "puerto-de-la-cruz": {
      intro:
        "Un classique du nord, avec sa vieille ville, ses piscines d’eau de mer et ses restaurants de cuisine canarienne.",
      highlights: ["Lago Martiánez", "Vieille ville", "Playa Jardín"],
    },
    "la-orotava": {
      intro:
        "Maisons à balcons de bois, guachinches et caves dans la vallée la plus verte de l’île.",
      highlights: ["Casa de los Balcones", "Guachinches", "Vallée de La Orotava"],
    },
    garachico: {
      intro:
        "Une petite ville historique rebâtie sur la lave, avec ses piscines naturelles et une jolie route jusqu’à Icod de los Vinos.",
      highlights: ["El Caletón", "Drago d’Icod", "Vieille ville"],
    },
    "santa-cruz-de-tenerife": {
      intro:
        "La capitale : shopping, marché couvert, gastrobars et la plage de Las Teresitas à dix minutes.",
      highlights: ["Marché Nuestra Señora de África", "Las Teresitas", "Auditorio"],
    },
    "la-laguna": {
      intro:
        "Ville universitaire classée au patrimoine mondial de l’UNESCO. Tapas, bars et sorties dans ses rues piétonnes.",
      highlights: ["Vieille ville UNESCO", "Quartier des bars", "Porte d’entrée de l’Anaga"],
    },
    anaga: {
      intro:
        "Forêt de lauriers, belvédères et routes en lacets. Une réserve de biosphère, paradis des randonneurs et des motards.",
      highlights: ["Cruz del Carmen", "Taganana", "Roque de las Bodegas"],
    },
  },
  vendors: {
    "teide-moto-experience": {
      description:
        "Location de motos Voge et balades guidées sur les plus belles routes de Tenerife : Teide, Anaga, côte sud et route d’Icod et Garachico. Petits groupes et guides locaux.",
      hours: "Du lundi au dimanche, 9 h–19 h",
    },
    "la-terraza-del-duque": {
      description:
        "Cuisine canarienne du marché avec vue sur la Playa del Duque. Poisson du jour et plats de riz.",
      hours: "12 h 30–23 h",
    },
    "guachinche-el-lagar": {
      description:
        "Guachinche familial : vin de la propriété, viande de chèvre et papas arrugadas (pommes de terre ridées).",
      hours: "mer.–dim., 12 h–22 h",
    },
    "sabor-santa-cruz": {
      description:
        "Tapas créatives dans la rue La Noria : produits canariens et touche fusion.",
      hours: "13 h–minuit",
    },
    "sunset-rooftop-americas": {
      description:
        "Bar à cocktails sur les toits, DJ au coucher du soleil et vue sur La Gomera.",
      hours: "17 h–2 h",
    },
    "bodega-valle-norte": {
      description:
        "Domaine familial aux vignes en terrasses. Visites guidées et dégustations de vins canariens.",
      hours: "mar.–sam., 10 h–18 h",
    },
    "dulce-laguna": {
      description:
        "Pâtisserie artisanale et café de spécialité dans la vieille ville de La Laguna.",
      hours: "8 h–20 h 30",
    },
    "helados-la-playa": {
      description:
        "Glaces artisanales aux fruits canariens : banane, gofio, mangue et amande.",
      hours: "11 h–23 h",
    },
    "oceano-spa": {
      description:
        "Spa d’hôtel avec circuit aquatique, sauna, hammam et cabines pour couples.",
      hours: "10 h–20 h",
    },
    "zen-puerto": {
      description:
        "Massages thérapeutiques, pierres chaudes et réflexologie dans le centre de Puerto de la Cruz.",
      hours: "10 h–21 h",
    },
    "azul-buceo": {
      description:
        "Centre de plongée PADI : baptêmes, plongées avec les tortues et formations.",
      hours: "8 h 30–18 h",
    },
    "gigantes-sea-tours": {
      description:
        "Bateau à fond de verre : dauphins, globicéphales et baignade face aux falaises.",
      hours: "Départs à 10 h, 13 h et 16 h",
    },
    "noche-americas": {
      description:
        "Discothèque avec tables VIP, terrasse et soirées house et reggaeton.",
      hours: "jeu.–sam., 23 h 30–6 h",
    },
    "la-laguna-tapas-tour": {
      description:
        "Tournée des bars à tapas avec guide dans la vieille ville de La Laguna.",
      hours: "ven.–sam., 20 h",
    },
  },
  offers: {
    7795: {
      title: "Balade guidée à moto jusqu’au Teide : l’incontournable de Tenerife",
      shortTitle: "Balade à moto au Teide",
      summary:
        "De la côte jusqu’au parc national du Teide avec un guide local, à travers la pinède canarienne, les belvédères et les paysages volcaniques.",
      duration: "4 à 5 heures",
      sections: [
        {
          title: "Le Teide sur deux roues",
          body: "Parcourez quelques-unes des routes les plus spectaculaires de Tenerife avec un guide local. On monte de la côte jusqu’au parc national du Teide, à travers la pinède canarienne et de belvédère en belvédère, avec des pauses photo et l’histoire de ce paysage classé au patrimoine mondial racontée en chemin.",
        },
        { title: "La balade comprend", list: tourIncludesFr },
        {
          title: "Itinéraire indicatif",
          body: "Costa Adeje → Vilaflor → parc national du Teide → Roques et belvédères → Chío → Costa Adeje. L’itinéraire peut changer en fonction de la météo ou pour des raisons de sécurité.",
        },
        { title: "Conditions requises", list: motoReqFr },
      ],
      conditions: motoConditionsFr,
    },
    7802: {
      title: "Balade guidée à moto dans l’Anaga : forêts, belvédères et lacets",
      shortTitle: "Balade à moto dans l’Anaga",
      summary:
        "Forêt de lauriers, virages et belvédères sur l’Atlantique dans le massif d’Anaga, réserve de biosphère.",
      duration: "Journée complète",
      sections: [
        {
          title: "L’Anaga à moto",
          body: "Une journée sur les routes de montagne du massif d’Anaga : forêt de lauriers, Cruz del Carmen, Pico del Inglés, puis descente vers la côte nord. L’un des plus beaux parcours à moto d’Europe.",
        },
        { title: "La balade comprend", list: tourIncludesFr },
        { title: "Conditions requises", list: motoReqFr },
      ],
      conditions: motoConditionsFr,
    },
    7805: {
      title: "Balade guidée à moto sur la côte sud : falaises de Los Gigantes et routes panoramiques",
      shortTitle: "Balade à moto sur la côte sud",
      summary:
        "Des routes panoramiques à travers le sud-ouest jusqu’aux falaises de Los Gigantes, avec des arrêts aux belvédères.",
      duration: "3 à 4 heures",
      sections: [
        {
          title: "La côte sud à moto",
          body: "Un parcours court et très panoramique : départ de Costa Adeje, cap sur Guía de Isora et Santiago del Teide, pour finir face aux falaises de Los Gigantes.",
        },
        { title: "La balade comprend", list: tourIncludesFr },
        { title: "Conditions requises", list: motoReqFr },
      ],
      conditions: motoConditionsFr,
    },
    7813: {
      title: "Balade guidée à moto à Icod de los Vinos et Garachico : le Tenerife authentique",
      shortTitle: "Balade à moto à Icod et Garachico",
      summary:
        "Le dragonnier millénaire d’Icod, la ville historique de Garachico et les piscines d’El Caletón, en traversant l’île à moto.",
      duration: "5 heures",
      sections: [
        {
          title: "Le Tenerife authentique",
          body: "Cap au nord par Santiago del Teide pour découvrir Icod de los Vinos et son dragonnier millénaire, puis descente vers Garachico, la ville qui a su renaître de la lave.",
        },
        { title: "La balade comprend", list: tourIncludesFr },
        { title: "Conditions requises", list: motoReqFr },
      ],
      conditions: motoConditionsFr,
    },
    7768: {
      title: "Location de moto Voge 900 DSX à Tenerife",
      shortTitle: "Location Voge 900 DSX (1 jour)",
      summary:
        "Un trail de 900 cm³ confortable et puissant pour explorer Tenerife à votre rythme.",
      duration: "24 heures",
      sections: [
        {
          title: "Tenerife à votre rythme",
          body: "La moto vous est remise révisée, propre et prête à partir pour le Teide, l’Anaga, Los Gigantes ou Garachico.",
        },
        { title: "La location comprend", list: rentalIncludesFr },
        { title: "Options", list: rentalExtrasFr },
        {
          title: "Conditions requises",
          list: [
            "Permis de conduire catégorie A",
            "Âge minimum : 21 ans",
            "Au moins 2 ans d’expérience",
            "Carte d’identité ou passeport",
          ],
        },
      ],
      conditions: [
        ...rentalConditionsFr,
        "Le conducteur est responsable des amendes ou infractions commises pendant la location.",
        "Sous réserve de disponibilité.",
      ],
    },
    7762: {
      title: "Location de moto Voge 525 DSX à Tenerife",
      shortTitle: "Location Voge 525 DSX (1 jour)",
      summary:
        "Le trail polyvalent par excellence pour les titulaires du permis A2. Idéal pour explorer l’île en toute liberté.",
      duration: "24 heures",
      sections: [
        {
          title: "Louez une Voge 525 DSX",
          body: "L’un des trails les plus confortables du marché, parfait pour le Teide, l’Anaga, Los Gigantes ou Garachico.",
        },
        { title: "La location comprend", list: rentalIncludesFr },
        { title: "Options", list: rentalExtrasFr },
        {
          title: "Conditions requises",
          list: [
            "Permis de conduire catégorie A2",
            "Âge minimum : 21 ans",
            "Au moins 2 ans d’expérience",
            "Carte d’identité ou passeport",
          ],
        },
      ],
      conditions: [...rentalConditionsFr, "Sous réserve de disponibilité."],
    },
    9001: {
      title: "Menu dégustation pour deux avec vue sur la mer à Playa del Duque",
      shortTitle: "Menu dégustation pour 2",
      summary:
        "Six plats de cuisine canarienne du marché et une bouteille de vin blanc de Tenerife, face à l’Atlantique.",
      duration: "2 heures",
      sections: [
        {
          title: "Ce qui est inclus",
          list: [
            "Amuse-bouche de bienvenue",
            "6 plats à partager",
            "Dessert maison",
            "1 bouteille de vin blanc AOP Abona",
            "Eau et café",
          ],
        },
      ],
      conditions: stdFr(["Valable du lundi au jeudi.", "Non cumulable avec d’autres promotions."]),
    },
    9002: {
      title: "Repas canarien dans un guachinche pour 4 avec vin maison",
      shortTitle: "Guachinche pour 4",
      summary:
        "Viande de chèvre, travers de porc et épi de maïs, papas arrugadas au mojo et une carafe du vin de la maison.",
      sections: [
        {
          title: "Ce qui est inclus",
          list: [
            "Entrée de fromage grillé au mojo",
            "2 plats au choix",
            "Papas arrugadas",
            "Carafe de vin ou sodas",
            "Dessert",
          ],
        },
      ],
      conditions: stdFr(["Valable du mercredi au dimanche."]),
    },
    9003: {
      title: "5 tapas et 2 verres de vin à Santa Cruz",
      shortTitle: "5 tapas + 2 verres",
      summary: "Des tapas créatives à base de produits canariens dans la rue La Noria.",
      sections: [{ title: "Ce qui est inclus", list: ["5 tapas du chef", "2 verres de vin canarien"] }],
      conditions: stdFr(),
    },
    9004: {
      title: "2 cocktails au coucher du soleil sur un rooftop de Las Américas",
      shortTitle: "2 cocktails en rooftop",
      summary:
        "Deux cocktails signature et des nachos à partager, pendant que le soleil se couche derrière La Gomera.",
      sections: [
        {
          title: "Ce qui est inclus",
          list: ["2 cocktails de la carte signature", "Nachos à partager", "DJ à partir de 19 h"],
        },
      ],
      conditions: stdFr(["Valable tous les jours de 17 h à 20 h."]),
    },
    9005: {
      title: "Visite de cave et dégustation de 5 vins canariens dans la vallée de La Orotava",
      shortTitle: "Dégustation de 5 vins canariens",
      summary:
        "Promenade dans les vignes en terrasses, visite du chai et dégustation accompagnée de fromages de l’île.",
      duration: "1 h 30",
      sections: [
        {
          title: "Ce qui est inclus",
          list: ["Visite guidée du vignoble et de la cave", "Dégustation de 5 vins", "Plateau de fromages canariens"],
        },
      ],
      conditions: stdFr(),
    },
    9006: {
      title: "Petit-déjeuner gourmand pour deux dans une pâtisserie artisanale de La Laguna",
      shortTitle: "Petit-déjeuner gourmand pour 2",
      summary: "Deux cafés de spécialité, un jus frais et deux parts du gâteau du jour.",
      sections: [
        {
          title: "Ce qui est inclus",
          list: ["2 cafés de spécialité", "2 jus frais", "2 parts de gâteau"],
        },
      ],
      conditions: stdFr(["Sans réservation préalable."]),
    },
    9007: {
      title: "2 coupes de glace artisanale aux fruits canariens à Los Cristianos",
      shortTitle: "2 coupes de glace artisanale",
      summary:
        "Banane, gofio, mangue ou amande : des glaces préparées chaque matin, juste à côté de la promenade.",
      sections: [
        {
          title: "Ce qui est inclus",
          list: ["2 coupes moyennes de 3 parfums", "Garniture au choix"],
        },
      ],
      conditions: stdFr(["Sans réservation préalable."]),
    },
    9008: {
      title: "Circuit spa + massage de 30 minutes pour deux à Costa Adeje",
      shortTitle: "Spa + massage pour 2",
      summary:
        "Circuit aquatique, sauna et hammam, suivis d’un massage relaxant en cabine double.",
      duration: "2 heures",
      sections: [
        {
          title: "Ce qui est inclus",
          list: [
            "Circuit spa de 90 minutes",
            "Massage relaxant de 30 minutes par personne",
            "Infusion et fruits",
            "Peignoir et chaussons",
          ],
        },
      ],
      conditions: stdFr(["Maillot de bain obligatoire."]),
    },
    9009: {
      title: "Massage aux pierres chaudes de 60 minutes à Puerto de la Cruz",
      shortTitle: "Massage aux pierres chaudes 60'",
      summary: "Massage complet du corps aux pierres volcaniques chaudes et aux huiles essentielles.",
      duration: "60 minutes",
      sections: [{ title: "Ce qui est inclus", list: ["Massage de 60 minutes", "Douche et thé"] }],
      conditions: stdFr(),
    },
    9010: {
      title: "Baptême de plongée avec les tortues à Los Cristianos",
      shortTitle: "Baptême de plongée",
      summary:
        "Votre première plongée, sans aucune expérience requise, avec un moniteur PADI et dans une zone fréquentée par les tortues.",
      duration: "3 heures",
      sections: [
        {
          title: "Ce qui est inclus",
          list: [
            "Cours théorique",
            "Plongée de 40 minutes à 6 m",
            "Équipement complet",
            "Photos sous-marines",
          ],
        },
      ],
      conditions: stdFr(["Âge minimum : 10 ans.", "Il est obligatoire de savoir nager."]),
    },
    9011: {
      title: "Observation des dauphins et globicéphales à Los Gigantes (3 h)",
      shortTitle: "Observation des baleines et dauphins",
      summary:
        "Bateau à fond de verre, baignade dans une crique face aux falaises et repas à bord.",
      duration: "3 heures",
      sections: [
        {
          title: "Ce qui est inclus",
          list: ["Sortie en bateau de 3 heures", "Repas et boissons à bord", "Arrêt baignade et snorkeling"],
        },
      ],
      conditions: stdFr(["Enfants de 2 à 11 ans : même bon que les adultes."]),
    },
    9012: {
      title: "Entrée + 2 consommations dans une discothèque de Las Américas",
      shortTitle: "Entrée + 2 consommations",
      summary: "Coupe-file à l’entrée et deux consommations, du jeudi au samedi.",
      sections: [
        {
          title: "Ce qui est inclus",
          list: ["Entrée sans file d’attente", "2 consommations (long drink ou bière)"],
        },
      ],
      conditions: stdFr(["Réservé aux plus de 18 ans.", "Valable jeudi, vendredi et samedi."]),
    },
    9013: {
      title: "Table VIP d’anniversaire (8 personnes) avec bouteille et gâteau",
      shortTitle: "Table VIP anniversaire",
      summary: "Une table réservée, une bouteille premium avec softs, un gâteau et des bougies feux de Bengale.",
      sections: [
        {
          title: "Ce qui est inclus",
          list: ["Table VIP pour 8", "1 bouteille premium + 8 softs", "Gâteau d’anniversaire"],
        },
      ],
      conditions: stdFr(["Réservation 72 heures à l’avance."]),
    },
    9014: {
      title: "Tournée guidée des tapas à La Laguna (4 bars)",
      shortTitle: "Tournée des tapas à La Laguna",
      summary:
        "Quatre bars de la vieille ville avec un guide local, une tapa et une boisson dans chacun.",
      duration: "3 heures",
      sections: [{ title: "Ce qui est inclus", list: ["Guide local", "4 tapas", "4 boissons"] }],
      conditions: stdFr(),
    },
  },
};
