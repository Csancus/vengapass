import type { CategorySlug, OfferSection } from "../../types";

export const categoriesEn: Record<
  CategorySlug,
  { label: string; name: string; seoTitle: string; h1: string; intro: string }
> = {
  restaurantes: {
    label: "Food",
    name: "Restaurants",
    seoTitle: "Restaurant deals in Tenerife, up to 40% off",
    h1: "Restaurant deals in Tenerife",
    intro:
      "Tasting menus, sea-view dinners, tapas and brunch at a discount. Buy the voucher, book a table and pay less when you eat.",
  },
  bebidas: {
    label: "Drinks",
    name: "Drinks and cocktails",
    seoTitle: "Cocktails and wine tastings in Tenerife with discounts",
    h1: "Cocktails, wine and tastings in Tenerife",
    intro:
      "Rooftops, wineries and cocktail bars across the island. Vouchers for sunset drinks, Canarian wine tastings and happy hours.",
  },
  dulces: {
    label: "Sweets",
    name: "Sweets and cafés",
    seoTitle: "Bakeries, ice cream shops and cafés in Tenerife: deals",
    h1: "Sweets, coffee and afternoon treats in Tenerife",
    intro:
      "Cakes, handmade ice cream, breakfasts and afternoon snacks in the best local bakeries and cafés.",
  },
  experiencias: {
    label: "Experiences",
    name: "Experiences and activities",
    seoTitle: "Tenerife activity deals: tours, motorbikes and boat trips",
    h1: "Discounts on experiences and activities in Tenerife",
    intro:
      "Teide tours, motorbike routes, diving, boat trips and whale and dolphin watching. Book with local guides and save.",
  },
  bienestar: {
    label: "Wellness",
    name: "Spa and wellness",
    seoTitle: "Wellness deals in Tenerife: massages and relaxation",
    h1: "Wellness deals in Tenerife",
    intro:
      "Spa circuits, massages for two and beauty treatments in local hotels and wellness centres, at a discount.",
  },
  fiesta: {
    label: "Nightlife",
    name: "Nightlife and parties",
    seoTitle: "Nightlife in Tenerife: club tickets and VIP tables with discounts",
    h1: "Nightlife in Tenerife",
    intro:
      "Tickets, VIP tables and drinks in Las Américas, Santa Cruz and La Laguna. Plans for a night out without overpaying.",
  },
};

export const zonesEn: Record<string, { intro: string; highlights: string[] }> = {
  "costa-adeje": {
    intro:
      "Hotels, calm beaches and some of the best restaurants in the south. Many Teide and sea excursions start here.",
    highlights: ["Playa del Duque", "La Caleta", "Siam Park nearby", "Boat departures from Puerto Colón"],
  },
  "los-cristianos": {
    intro:
      "A fishing town with a seafront promenade, ferries to La Gomera and lively terraces. A good base for fresh fish and boat trips.",
    highlights: ["Seafront promenade", "Las Vistas beach", "Ferry to La Gomera"],
  },
  "playa-de-las-americas": {
    intro:
      "The island's busiest nightlife area. Terraces, cocktail bars and clubs a few steps from the beach.",
    highlights: ["Las Verónicas", "Golden Mile", "Playa de Troya"],
  },
  "los-gigantes": {
    intro:
      "Cliffs 600 metres high drop straight into the sea. The best place to see dolphins and pilot whales from a boat.",
    highlights: ["Cliffs", "Whale and dolphin watching", "Puerto Santiago"],
  },
  "el-medano": {
    intro:
      "Steady wind, kitesurfing and windsurfing. A young, relaxed atmosphere beside Montaña Roja.",
    highlights: ["Kitesurfing", "Montaña Roja", "La Tejita beach"],
  },
  teide: {
    intro:
      "The highest volcano in Spain and a UNESCO World Heritage Site. Motorbike routes, guided excursions and stargazing.",
    highlights: ["Cable car", "Roques de García", "Stargazing"],
  },
  "puerto-de-la-cruz": {
    intro:
      "A northern classic with an old town, seawater pools and restaurants serving Canarian food.",
    highlights: ["Lago Martiánez", "Old town", "Playa Jardín"],
  },
  "la-orotava": {
    intro:
      "Houses with wooden balconies, guachinches and wineries in the greenest valley on the island.",
    highlights: ["Casa de los Balcones", "Guachinches", "La Orotava Valley"],
  },
  garachico: {
    intro:
      "A historic town rebuilt on lava, with natural pools and a route that links up with Icod de los Vinos.",
    highlights: ["El Caletón", "Drago de Icod", "Old town"],
  },
  "santa-cruz-de-tenerife": {
    intro:
      "The capital: shopping, a food market, gastrobars and Las Teresitas beach ten minutes away.",
    highlights: ["Nuestra Señora de África Market", "Las Teresitas", "Auditorio"],
  },
  "la-laguna": {
    intro:
      "A university city and UNESCO World Heritage Site. Tapas, bars and nightlife along pedestrian streets.",
    highlights: ["UNESCO old town", "Bar district", "Gateway to Anaga"],
  },
  anaga: {
    intro:
      "Laurel forest, viewpoints and winding roads. A Biosphere Reserve and a paradise for hikers and motorcyclists.",
    highlights: ["Cruz del Carmen", "Taganana", "Roque de las Bodegas"],
  },
};

export const vendorsEn: Record<string, { description: string; hours: string }> = {
  "teide-moto-experience": {
    description:
      "Voge motorbike rental and guided tours on Tenerife's best roads: Teide, Anaga, the south coast and the Icod and Garachico route. Small groups and local guides.",
    hours: "Monday to Sunday, 9:00–19:00",
  },
  "la-terraza-del-duque": {
    description:
      "Canarian market cuisine with views of Playa del Duque. Fish of the day and rice dishes.",
    hours: "12:30–23:00",
  },
  "guachinche-el-lagar": {
    description:
      "Family-run guachinche with home-grown wine, goat meat and papas arrugadas (wrinkled potatoes).",
    hours: "Wed–Sun, 12:00–22:00",
  },
  "sabor-santa-cruz": {
    description:
      "Creative tapas on Calle La Noria. Canarian produce with a fusion twist.",
    hours: "13:00–00:00",
  },
  "sunset-rooftop-americas": {
    description:
      "Rooftop cocktail bar with a DJ at sunset and views of La Gomera.",
    hours: "17:00–02:00",
  },
  "bodega-valle-norte": {
    description:
      "Family winery with terraced vineyards. Guided visits and Canarian wine tastings.",
    hours: "Tue–Sat, 10:00–18:00",
  },
  "dulce-laguna": {
    description:
      "Artisan bakery and specialty coffee in the old town of La Laguna.",
    hours: "8:00–20:30",
  },
  "helados-la-playa": {
    description:
      "Handmade ice cream with Canarian fruit: banana, gofio, mango and almond.",
    hours: "11:00–23:00",
  },
  "oceano-spa": {
    description:
      "Hotel spa with a water circuit, sauna, steam room and couples' treatment rooms.",
    hours: "10:00–20:00",
  },
  "zen-puerto": {
    description:
      "Therapeutic massage, hot stones and reflexology in the centre of Puerto de la Cruz.",
    hours: "10:00–21:00",
  },
  "azul-buceo": {
    description:
      "PADI dive centre. Introductory dives, dives with turtles and courses.",
    hours: "8:30–18:00",
  },
  "gigantes-sea-tours": {
    description:
      "Glass-bottom boat trips: dolphins, pilot whales and a swim in front of the cliffs.",
    hours: "Departures at 10:00, 13:00 and 16:00",
  },
  "noche-americas": {
    description:
      "Nightclub with VIP tables, a terrace and house and reggaeton sessions.",
    hours: "Thu–Sat, 23:30–06:00",
  },
  "la-laguna-tapas-tour": {
    description:
      "Guided bar and tapas route through the old town of La Laguna.",
    hours: "Fri–Sat, 20:00",
  },
};

const motoConditionsEn = [
  "Arrive 15 minutes before the start.",
  "You must bring your original driving licence and an ID document.",
  "Closed shoes and comfortable clothes are recommended.",
  "The guide may change the route for safety or weather reasons.",
  "Subject to availability.",
  "Free cancellation up to 24 hours before.",
];
const motoReqEn = [
  "Valid driving licence (A2 or A depending on the bike).",
  "Minimum age: 21.",
  "At least 2 years of motorcycle riding experience.",
  "ID card or passport.",
];
const tourIncludesEn = [
  "Premium motorbike (Voge 525 DSX or Voge 900 DSX depending on your booking)",
  "Approved helmet, jacket and gloves",
  "Fuel",
  "Local guide",
  "Drink and snack during the route",
  "Photo stops",
  "Basic insurance and assistance",
  "Teide Moto Experience souvenir",
];
const rentalIncludesEn = [
  "Approved helmet",
  "Basic insurance",
  "Roadside assistance",
  "Serviced motorbike",
  "Personal service",
];
const rentalExtrasEn = ["Jacket: €5/day", "Gloves: €3/day"];
const rentalConditionsEn = [
  "Arrive 15 minutes before the agreed time.",
  "You must show your original driving licence and an ID document.",
  "The bike is handed over with a full tank and must be returned the same way.",
  "Riding off-road is not allowed.",
];

const stdEn = (extra: string[] = []) => [
  "Advance booking required, quoting your order number.",
  "Show the voucher code or QR at the time of service.",
  "Valid for 90 days from purchase.",
  ...extra,
];

export const offersEn: Record<
  number,
  {
    title: string;
    shortTitle: string;
    summary: string;
    duration?: string;
    sections: OfferSection[];
    conditions: string[];
  }
> = {
  7795: {
    title: "Guided motorbike tour to Teide | The ultimate Tenerife experience",
    shortTitle: "Motorbike tour to Teide",
    summary:
      "Ride from the coast up to Teide National Park with a local guide, through Canarian pine forest, viewpoints and volcanic landscapes.",
    duration: "4–5 hours",
    sections: [
      {
        title: "Discover Teide on two wheels",
        body: "Ride some of the most spectacular roads in Tenerife with a local guide. We climb from the coast to Teide National Park, through Canarian pine forest and past viewpoints, with stops for photos and to hear the story of this World Heritage landscape.",
      },
      { title: "The tour includes", list: tourIncludesEn },
      {
        title: "Approximate route",
        body: "Costa Adeje → Vilaflor → Teide National Park → Roques and viewpoints → Chío → Costa Adeje. The route may change for weather or safety reasons.",
      },
      { title: "Requirements", list: motoReqEn },
    ],
    conditions: motoConditionsEn,
  },
  7802: {
    title: "Guided motorbike tour of Anaga | Forests, viewpoints and unique roads",
    shortTitle: "Motorbike tour of Anaga",
    summary:
      "Laurel forest, bends and Atlantic viewpoints in the Anaga massif, a Biosphere Reserve.",
    duration: "Full day",
    sections: [
      {
        title: "Anaga by motorbike",
        body: "A day on the mountain roads of the Anaga massif: laurel forest, Cruz del Carmen, Pico del Inglés and the descent to the north coast. One of the most beautiful motorbike routes in Europe.",
      },
      { title: "The tour includes", list: tourIncludesEn },
      { title: "Requirements", list: motoReqEn },
    ],
    conditions: motoConditionsEn,
  },
  7805: {
    title: "Guided motorbike tour of the south coast | Los Gigantes cliffs and scenic roads",
    shortTitle: "Motorbike tour of the south coast",
    summary:
      "Scenic roads across the southwest to the Los Gigantes cliffs, with stops at viewpoints.",
    duration: "3–4 hours",
    sections: [
      {
        title: "The south coast by motorbike",
        body: "A short, very scenic route: we leave Costa Adeje for Guía de Isora and Santiago del Teide, and finish facing the Los Gigantes cliffs.",
      },
      { title: "The tour includes", list: tourIncludesEn },
      { title: "Requirements", list: motoReqEn },
    ],
    conditions: motoConditionsEn,
  },
  7813: {
    title: "Guided motorbike tour to Icod de los Vinos and Garachico | The most authentic route in Tenerife",
    shortTitle: "Motorbike tour to Icod and Garachico",
    summary:
      "The thousand-year-old Dragon Tree of Icod, the historic town of Garachico and the El Caletón pools, crossing the island by motorbike.",
    duration: "5 hours",
    sections: [
      {
        title: "The most authentic route",
        body: "We cross through Santiago del Teide to the north to visit Icod de los Vinos and its thousand-year-old Dragon Tree, then drop down to Garachico, the town that was reborn on lava.",
      },
      { title: "The tour includes", list: tourIncludesEn },
      { title: "Requirements", list: motoReqEn },
    ],
    conditions: motoConditionsEn,
  },
  7768: {
    title: "Voge 900 DSX motorbike rental in Tenerife",
    shortTitle: "Voge 900 DSX rental (1 day)",
    summary:
      "A comfortable, powerful 900 cc adventure bike to explore Tenerife at your own pace.",
    duration: "24 hours",
    sections: [
      {
        title: "Tenerife at your own pace",
        body: "The bike is handed over checked, clean and ready for Teide, Anaga, Los Gigantes or Garachico.",
      },
      { title: "The rental includes", list: rentalIncludesEn },
      { title: "Optional extras", list: rentalExtrasEn },
      {
        title: "Requirements",
        list: [
          "Category A driving licence",
          "Minimum age: 21",
          "At least 2 years of experience",
          "ID card or passport",
        ],
      },
    ],
    conditions: [
      ...rentalConditionsEn,
      "The rider is responsible for any fines or offences during the rental.",
      "Subject to availability.",
    ],
  },
  7762: {
    title: "Voge 525 DSX motorbike rental in Tenerife",
    shortTitle: "Voge 525 DSX rental (1 day)",
    summary:
      "The most versatile adventure bike for A2 licence holders. Ideal for exploring the island with total freedom.",
    duration: "24 hours",
    sections: [
      {
        title: "Rent a Voge 525 DSX",
        body: "One of the most comfortable adventure bikes on the market, perfect for Teide, Anaga, Los Gigantes or Garachico.",
      },
      { title: "The rental includes", list: rentalIncludesEn },
      { title: "Optional extras", list: rentalExtrasEn },
      {
        title: "Requirements",
        list: [
          "Category A2 driving licence",
          "Minimum age: 21",
          "At least 2 years of experience",
          "ID card or passport",
        ],
      },
    ],
    conditions: [...rentalConditionsEn, "Subject to availability."],
  },
  9001: {
    title: "Tasting menu for two with sea views at Playa del Duque",
    shortTitle: "Tasting menu for 2",
    summary:
      "Six courses of Canarian market cuisine and a bottle of Tenerife white wine, facing the Atlantic.",
    duration: "2 hours",
    sections: [
      {
        title: "What's included",
        list: [
          "Welcome appetiser",
          "6 dishes to share",
          "Homemade dessert",
          "1 bottle of DO Abona white wine",
          "Water and coffee",
        ],
      },
    ],
    conditions: stdEn(["Valid Monday to Thursday.", "Cannot be combined with other promotions."]),
  },
  9002: {
    title: "Canarian lunch in a guachinche for 4 with house wine",
    shortTitle: "Guachinche for 4",
    summary:
      "Goat meat, pork ribs with corn on the cob, papas arrugadas with mojo and a jug of home-grown wine.",
    sections: [
      {
        title: "What's included",
        list: [
          "Starter of grilled cheese with mojo",
          "2 main courses of your choice",
          "Papas arrugadas",
          "Jug of wine or soft drinks",
          "Dessert",
        ],
      },
    ],
    conditions: stdEn(["Valid Wednesday to Sunday."]),
  },
  9003: {
    title: "5 tapas and 2 glasses of wine in Santa Cruz",
    shortTitle: "5 tapas + 2 glasses",
    summary: "Creative tapas made with Canarian produce on Calle La Noria.",
    sections: [{ title: "What's included", list: ["5 chef's tapas", "2 glasses of Canarian wine"] }],
    conditions: stdEn(),
  },
  9004: {
    title: "2 sunset cocktails at a rooftop in Las Américas",
    shortTitle: "2 rooftop cocktails",
    summary:
      "Two signature cocktails and nachos to share while the sun sets behind La Gomera.",
    sections: [
      {
        title: "What's included",
        list: ["2 cocktails from the signature menu", "Nachos to share", "DJ music from 19:00"],
      },
    ],
    conditions: stdEn(["Valid every day from 17:00 to 20:00."]),
  },
  9005: {
    title: "Winery visit and tasting of 5 Canarian wines in the La Orotava Valley",
    shortTitle: "Tasting of 5 Canarian wines",
    summary:
      "A walk through terraced vineyards, the barrel room and a tasting with local island cheeses.",
    duration: "1.5 hours",
    sections: [
      {
        title: "What's included",
        list: ["Guided visit to the vineyard and winery", "Tasting of 5 wines", "Canarian cheese board"],
      },
    ],
    conditions: stdEn(),
  },
  9006: {
    title: "Sweet breakfast for two at an artisan bakery in La Laguna",
    shortTitle: "Sweet breakfast for 2",
    summary: "Two specialty coffees, fresh juice and two slices of the cake of the day.",
    sections: [
      {
        title: "What's included",
        list: ["2 specialty coffees", "2 fresh juices", "2 slices of cake"],
      },
    ],
    conditions: stdEn(["No advance booking needed."]),
  },
  9007: {
    title: "2 cups of handmade ice cream with Canarian fruit in Los Cristianos",
    shortTitle: "2 cups of handmade ice cream",
    summary:
      "Banana, gofio, mango or almond: ice cream made every morning by the promenade.",
    sections: [
      {
        title: "What's included",
        list: ["2 medium cups with 3 flavours", "Topping of your choice"],
      },
    ],
    conditions: stdEn(["No advance booking needed."]),
  },
  9008: {
    title: "Spa circuit + 30-minute massage for two in Costa Adeje",
    shortTitle: "Spa + massage for 2",
    summary:
      "A water circuit, sauna and steam room, followed by a relaxing massage in a double treatment room.",
    duration: "2 hours",
    sections: [
      {
        title: "What's included",
        list: [
          "90-minute spa circuit",
          "30-minute relaxing massage per person",
          "Herbal tea and fruit",
          "Bathrobe and slippers",
        ],
      },
    ],
    conditions: stdEn(["Swimwear is required."]),
  },
  9009: {
    title: "60-minute hot stone massage in Puerto de la Cruz",
    shortTitle: "Hot stone massage 60'",
    summary: "Full-body massage with warm volcanic stones and essential oils.",
    duration: "60 minutes",
    sections: [{ title: "What's included", list: ["60-minute massage", "Shower and tea"] }],
    conditions: stdEn(),
  },
  9010: {
    title: "Introductory dive with turtles in Los Cristianos",
    shortTitle: "Introductory dive",
    summary:
      "Your first dive with a PADI instructor, no experience needed, in an area where turtles live.",
    duration: "3 hours",
    sections: [
      {
        title: "What's included",
        list: [
          "Theory lesson",
          "40-minute dive to 6 m",
          "Full equipment",
          "Underwater photos",
        ],
      },
    ],
    conditions: stdEn(["Minimum age: 10.", "You must be able to swim."]),
  },
  9011: {
    title: "Dolphin and pilot whale watching in Los Gigantes (3 h)",
    shortTitle: "Whale and dolphin watching",
    summary:
      "Glass-bottom boat, a swim in a cove facing the cliffs and food on board.",
    duration: "3 hours",
    sections: [
      {
        title: "What's included",
        list: ["3-hour boat trip", "Food and drink on board", "Stop for swimming and snorkelling"],
      },
    ],
    conditions: stdEn(["Children aged 2 to 11 need their own voucher, at the same price."]),
  },
  9012: {
    title: "Entry + 2 drinks at a nightclub in Las Américas",
    shortTitle: "Entry + 2 drinks",
    summary: "Queue-free entry and two drinks. Thursday to Saturday.",
    sections: [
      {
        title: "What's included",
        list: ["Queue-free entry", "2 drinks (mixed drink or beer)"],
      },
    ],
    conditions: stdEn(["Over 18s only.", "Valid Thursday, Friday and Saturday."]),
  },
  9013: {
    title: "VIP table for a birthday (8 people) with a bottle and cake",
    shortTitle: "Birthday VIP table",
    summary: "A reserved table, a premium bottle with mixers, a cake and sparklers.",
    sections: [
      {
        title: "What's included",
        list: ["VIP table for 8", "1 premium bottle + 8 mixers", "Birthday cake"],
      },
    ],
    conditions: stdEn(["Book 72 hours in advance."]),
  },
  9014: {
    title: "Guided tapas route through La Laguna (4 bars)",
    shortTitle: "Tapas route in La Laguna",
    summary:
      "Four bars in the old town with a local guide, one tapa and one drink at each.",
    duration: "3 hours",
    sections: [{ title: "What's included", list: ["Local guide", "4 tapas", "4 drinks"] }],
    conditions: stdEn(),
  },
};
