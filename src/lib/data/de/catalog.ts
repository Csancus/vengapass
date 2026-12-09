import type { CatalogT } from "../../i18n/overlay-types";

// Catalogue overlay (de). Mirrors src/lib/data/en/catalog.ts; missing entries fall back to English.

const motoConditionsDe = [
  "Bitte finden Sie sich 15 Minuten vor Beginn ein.",
  "Bringen Sie unbedingt Ihren Original-Führerschein und einen Ausweis mit.",
  "Wir empfehlen geschlossene Schuhe und bequeme Kleidung.",
  "Der Guide kann die Route aus Sicherheits- oder Wettergründen ändern.",
  "Je nach Verfügbarkeit.",
  "Kostenlose Stornierung bis 24 Stunden vorher.",
];
const motoReqDe = [
  "Gültiger Führerschein (A2 oder A, je nach Motorrad).",
  "Mindestalter: 21 Jahre.",
  "Mindestens 2 Jahre Motorraderfahrung.",
  "Personalausweis oder Reisepass.",
];
const tourIncludesDe = [
  "Premium-Motorrad (Voge 525 DSX oder Voge 900 DSX, je nach Buchung)",
  "Zugelassener Helm, Jacke und Handschuhe",
  "Benzin",
  "Ortskundiger Guide",
  "Getränk und Snack unterwegs",
  "Fotostopps",
  "Basisversicherung und Pannenhilfe",
  "Souvenir von Teide Moto Experience",
];
const rentalIncludesDe = [
  "Zugelassener Helm",
  "Basisversicherung",
  "Pannenhilfe",
  "Gewartetes Motorrad",
  "Persönliche Betreuung",
];
const rentalExtrasDe = ["Jacke: 5 €/Tag", "Handschuhe: 3 €/Tag"];
const rentalConditionsDe = [
  "Bitte finden Sie sich 15 Minuten vor der vereinbarten Uhrzeit ein.",
  "Sie müssen Ihren Original-Führerschein und einen Ausweis vorlegen.",
  "Das Motorrad wird vollgetankt übergeben und muss vollgetankt zurückgegeben werden.",
  "Fahren abseits befestigter Straßen ist nicht erlaubt.",
];

const stdDe = (extra: string[] = []) => [
  "Vorherige Reservierung unter Angabe Ihrer Bestellnummer erforderlich.",
  "Zeigen Sie den Gutscheincode oder QR-Code bei der Leistung vor.",
  "Gültig 90 Tage ab Kauf.",
  ...extra,
];

export const catalog: CatalogT = {
  categories: {
    restaurantes: {
      label: "Essen",
      name: "Restaurants",
      seoTitle: "Restaurant-Angebote auf Teneriffa – bis zu 40 % günstiger",
      h1: "Restaurant-Angebote auf Teneriffa",
      intro:
        "Degustationsmenüs, Abendessen mit Meerblick, Tapas und Brunch zum reduzierten Preis. Gutschein kaufen, Tisch reservieren und beim Essen weniger zahlen.",
    },
    bebidas: {
      label: "Drinks",
      name: "Drinks und Cocktails",
      seoTitle: "Cocktails und Weinproben auf Teneriffa mit Rabatt",
      h1: "Cocktails, Wein und Verkostungen auf Teneriffa",
      intro:
        "Rooftop-Bars, Weingüter und Cocktailbars auf der ganzen Insel. Gutscheine für Sundowner, kanarische Weinproben und Happy Hours.",
    },
    dulces: {
      label: "Süßes",
      name: "Süßes und Cafés",
      seoTitle: "Konditoreien, Eisdielen und Cafés auf Teneriffa: Angebote",
      h1: "Süßes, Kaffee und Nachmittagsleckereien auf Teneriffa",
      intro:
        "Kuchen, hausgemachtes Eis, Frühstück und Kleinigkeiten am Nachmittag in den besten Konditoreien und Cafés der Insel.",
    },
    experiencias: {
      label: "Erlebnisse",
      name: "Erlebnisse und Aktivitäten",
      seoTitle: "Unternehmungen auf Teneriffa mit Rabatt: Touren, Motorrad und Meer",
      h1: "Erlebnisse und Aktivitäten auf Teneriffa",
      intro:
        "Teide-Touren, Motorradrouten, Tauchen, Bootsausflüge und Wal- und Delfinbeobachtung. Mit einheimischen Guides buchen und sparen.",
    },
    bienestar: {
      label: "Wellness",
      name: "Spa und Wellness",
      seoTitle: "Spa- und Massage-Angebote auf Teneriffa",
      h1: "Spa, Massagen und Wellness auf Teneriffa",
      intro:
        "Spa-Rundgänge, Massagen zu zweit und Beauty-Behandlungen in Hotels und Wellnesszentren der Insel – zum reduzierten Preis.",
    },
    fiesta: {
      label: "Nachtleben",
      name: "Nachtleben und Partys",
      seoTitle: "Nachtleben auf Teneriffa: Clubtickets und VIP-Tische mit Rabatt",
      h1: "Nachtleben auf Teneriffa",
      intro:
        "Tickets, VIP-Tische und Drinks in Las Américas, Santa Cruz und La Laguna. Ausgehen, ohne zu viel zu bezahlen.",
    },
  },
  zones: {
    "costa-adeje": {
      intro:
        "Hotels, ruhige Strände und einige der besten Restaurants im Süden. Viele Ausflüge zum Teide und aufs Meer starten hier.",
      highlights: ["Playa del Duque", "La Caleta", "Siam Park in der Nähe", "Bootsabfahrten ab Puerto Colón"],
    },
    "los-cristianos": {
      intro:
        "Ein Fischerort mit Strandpromenade, Fähren nach La Gomera und belebten Terrassen. Ideal für frischen Fisch und Bootsausflüge.",
      highlights: ["Strandpromenade", "Playa de Las Vistas", "Fähre nach La Gomera"],
    },
    "playa-de-las-americas": {
      intro:
        "Das lebhafteste Nachtleben der Insel. Terrassen, Cocktailbars und Clubs nur wenige Schritte vom Strand entfernt.",
      highlights: ["Las Verónicas", "Golden Mile", "Playa de Troya"],
    },
    "los-gigantes": {
      intro:
        "600 Meter hohe Steilklippen, die direkt ins Meer abfallen. Der beste Ort, um vom Boot aus Delfine und Grindwale zu sehen.",
      highlights: ["Steilklippen", "Wal- und Delfinbeobachtung", "Puerto Santiago"],
    },
    "el-medano": {
      intro:
        "Konstanter Wind, Kitesurfen und Windsurfen. Junge, entspannte Atmosphäre am Fuß des Montaña Roja.",
      highlights: ["Kitesurfen", "Montaña Roja", "Playa de La Tejita"],
    },
    teide: {
      intro:
        "Der höchste Vulkan Spaniens und UNESCO-Welterbe. Motorradrouten, geführte Ausflüge und Sternbeobachtung.",
      highlights: ["Seilbahn", "Roques de García", "Sternbeobachtung"],
    },
    "puerto-de-la-cruz": {
      intro:
        "Ein Klassiker im Norden mit Altstadt, Meerwasserpools und Restaurants mit kanarischer Küche.",
      highlights: ["Lago Martiánez", "Altstadt", "Playa Jardín"],
    },
    "la-orotava": {
      intro:
        "Häuser mit Holzbalkonen, Guachinches und Weingüter im grünsten Tal der Insel.",
      highlights: ["Casa de los Balcones", "Guachinches", "Orotava-Tal"],
    },
    garachico: {
      intro:
        "Ein historischer Ort, auf Lava wiederaufgebaut, mit Naturschwimmbecken und einer Route, die sich gut mit Icod de los Vinos verbinden lässt.",
      highlights: ["El Caletón", "Drago von Icod", "Altstadt"],
    },
    "santa-cruz-de-tenerife": {
      intro:
        "Die Hauptstadt: Shopping, Markthalle, Gastrobars und der Strand Las Teresitas nur zehn Minuten entfernt.",
      highlights: ["Markt Nuestra Señora de África", "Las Teresitas", "Auditorio"],
    },
    "la-laguna": {
      intro:
        "Universitätsstadt und UNESCO-Welterbe. Tapas, Bars und Nachtleben in den Fußgängergassen.",
      highlights: ["UNESCO-Altstadt", "Kneipenviertel", "Tor zum Anaga-Gebirge"],
    },
    anaga: {
      intro:
        "Lorbeerwald, Aussichtspunkte und kurvige Straßen. Biosphärenreservat und ein Paradies für Wanderer und Motorradfahrer.",
      highlights: ["Cruz del Carmen", "Taganana", "Roque de las Bodegas"],
    },
  },
  vendors: {
    "teide-moto-experience": {
      description:
        "Verleih von Voge-Motorrädern und geführte Touren auf den schönsten Straßen Teneriffas: Teide, Anaga, die Südküste und die Route über Icod und Garachico. Kleine Gruppen und einheimische Guides.",
      hours: "Montag bis Sonntag, 9:00–19:00 Uhr",
    },
    "la-terraza-del-duque": {
      description:
        "Kanarische Marktküche mit Blick auf die Playa del Duque. Fisch des Tages und Reisgerichte.",
      hours: "12:30–23:00 Uhr",
    },
    "guachinche-el-lagar": {
      description:
        "Familiengeführter Guachinche mit Wein aus eigenem Anbau, Ziegenfleisch und Papas arrugadas (Runzelkartoffeln).",
      hours: "Mi.–So., 12:00–22:00 Uhr",
    },
    "sabor-santa-cruz": {
      description:
        "Kreative Tapas in der Calle La Noria. Kanarische Produkte mit Fusion-Note.",
      hours: "13:00–0:00 Uhr",
    },
    "sunset-rooftop-americas": {
      description:
        "Rooftop-Cocktailbar mit DJ zum Sonnenuntergang und Blick auf La Gomera.",
      hours: "17:00–2:00 Uhr",
    },
    "bodega-valle-norte": {
      description:
        "Familienweingut mit Terrassenweinbergen. Führungen und Proben kanarischer Weine.",
      hours: "Di.–Sa., 10:00–18:00 Uhr",
    },
    "dulce-laguna": {
      description:
        "Handwerkliche Konditorei und Spezialitätenkaffee in der Altstadt von La Laguna.",
      hours: "8:00–20:30 Uhr",
    },
    "helados-la-playa": {
      description:
        "Hausgemachtes Eis mit kanarischen Früchten: Banane, Gofio, Mango und Mandel.",
      hours: "11:00–23:00 Uhr",
    },
    "oceano-spa": {
      description:
        "Hotel-Spa mit Wasserrundgang, Sauna, Dampfbad und Behandlungsräumen für Paare.",
      hours: "10:00–20:00 Uhr",
    },
    "zen-puerto": {
      description:
        "Therapeutische Massagen, Hot Stones und Reflexzonenmassage im Zentrum von Puerto de la Cruz.",
      hours: "10:00–21:00 Uhr",
    },
    "azul-buceo": {
      description:
        "PADI-Tauchzentrum. Schnuppertauchen, Tauchgänge mit Schildkröten und Kurse.",
      hours: "8:30–18:00 Uhr",
    },
    "gigantes-sea-tours": {
      description:
        "Bootsausflüge mit Glasboden: Delfine, Grindwale und Baden vor den Steilklippen.",
      hours: "Abfahrten um 10:00, 13:00 und 16:00 Uhr",
    },
    "noche-americas": {
      description:
        "Nachtclub mit VIP-Tischen, Terrasse und House- und Reggaeton-Sessions.",
      hours: "Do.–Sa., 23:30–6:00 Uhr",
    },
    "la-laguna-tapas-tour": {
      description:
        "Geführte Bar- und Tapas-Tour durch die Altstadt von La Laguna.",
      hours: "Fr.–Sa., 20:00 Uhr",
    },
  },
  offers: {
    7795: {
      title: "Geführte Motorradtour zum Teide | Das ultimative Teneriffa-Erlebnis",
      shortTitle: "Motorradtour zum Teide",
      summary:
        "Mit einheimischem Guide von der Küste hinauf in den Teide-Nationalpark – durch kanarische Kiefernwälder, vorbei an Aussichtspunkten und Vulkanlandschaften.",
      duration: "4–5 Stunden",
      sections: [
        {
          title: "Den Teide auf zwei Rädern entdecken",
          body: "Fahren Sie mit einem einheimischen Guide über einige der spektakulärsten Straßen Teneriffas. Von der Küste geht es hinauf in den Teide-Nationalpark, durch kanarische Kiefernwälder und an Aussichtspunkten vorbei – mit Stopps für Fotos und für die Geschichte dieser Welterbe-Landschaft.",
        },
        { title: "Die Tour beinhaltet", list: tourIncludesDe },
        {
          title: "Ungefähre Route",
          body: "Costa Adeje → Vilaflor → Teide-Nationalpark → Roques und Aussichtspunkte → Chío → Costa Adeje. Die Route kann sich aus Wetter- oder Sicherheitsgründen ändern.",
        },
        { title: "Voraussetzungen", list: motoReqDe },
      ],
      conditions: motoConditionsDe,
    },
    7802: {
      title: "Geführte Motorradtour durch Anaga | Wälder, Aussichtspunkte und einzigartige Straßen",
      shortTitle: "Motorradtour durch Anaga",
      summary:
        "Lorbeerwald, Kurven und Aussichtspunkte über dem Atlantik im Anaga-Gebirge, einem Biosphärenreservat.",
      duration: "Ganzer Tag",
      sections: [
        {
          title: "Anaga mit dem Motorrad",
          body: "Ein Tag auf den Bergstraßen des Anaga-Gebirges: Lorbeerwald, Cruz del Carmen, Pico del Inglés und die Abfahrt zur Nordküste. Eine der schönsten Motorradrouten Europas.",
        },
        { title: "Die Tour beinhaltet", list: tourIncludesDe },
        { title: "Voraussetzungen", list: motoReqDe },
      ],
      conditions: motoConditionsDe,
    },
    7805: {
      title: "Geführte Motorradtour an der Südküste | Klippen von Los Gigantes und Panoramastraßen",
      shortTitle: "Motorradtour an der Südküste",
      summary:
        "Panoramastraßen durch den Südwesten bis zu den Klippen von Los Gigantes, mit Stopps an Aussichtspunkten.",
      duration: "3–4 Stunden",
      sections: [
        {
          title: "Die Südküste vom Motorrad aus",
          body: "Eine kurze, sehr aussichtsreiche Route: Von Costa Adeje fahren wir nach Guía de Isora und Santiago del Teide und enden vor den Klippen von Los Gigantes.",
        },
        { title: "Die Tour beinhaltet", list: tourIncludesDe },
        { title: "Voraussetzungen", list: motoReqDe },
      ],
      conditions: motoConditionsDe,
    },
    7813: {
      title: "Geführte Motorradtour nach Icod de los Vinos und Garachico | Die authentischste Route Teneriffas",
      shortTitle: "Motorradtour nach Icod und Garachico",
      summary:
        "Der tausendjährige Drachenbaum von Icod, der historische Ort Garachico und die Naturbecken von El Caletón – quer über die Insel mit dem Motorrad.",
      duration: "5 Stunden",
      sections: [
        {
          title: "Die authentischste Route",
          body: "Über Santiago del Teide fahren wir in den Norden nach Icod de los Vinos mit seinem tausendjährigen Drachenbaum und dann hinunter nach Garachico, dem Ort, der auf der Lava neu entstand.",
        },
        { title: "Die Tour beinhaltet", list: tourIncludesDe },
        { title: "Voraussetzungen", list: motoReqDe },
      ],
      conditions: motoConditionsDe,
    },
    7768: {
      title: "Motorradverleih Voge 900 DSX auf Teneriffa",
      shortTitle: "Voge 900 DSX mieten (1 Tag)",
      summary:
        "Eine komfortable, kraftvolle 900-cm³-Adventure-Maschine, um Teneriffa in Ihrem eigenen Tempo zu erkunden.",
      duration: "24 Stunden",
      sections: [
        {
          title: "Teneriffa in Ihrem Tempo",
          body: "Das Motorrad wird geprüft, sauber und startklar übergeben – bereit für Teide, Anaga, Los Gigantes oder Garachico.",
        },
        { title: "Die Miete beinhaltet", list: rentalIncludesDe },
        { title: "Optionale Extras", list: rentalExtrasDe },
        {
          title: "Voraussetzungen",
          list: [
            "Führerschein der Klasse A",
            "Mindestalter: 21 Jahre",
            "Mindestens 2 Jahre Erfahrung",
            "Personalausweis oder Reisepass",
          ],
        },
      ],
      conditions: [
        ...rentalConditionsDe,
        "Der Fahrer haftet für Bußgelder und Verkehrsverstöße während der Mietdauer.",
        "Je nach Verfügbarkeit.",
      ],
    },
    7762: {
      title: "Motorradverleih Voge 525 DSX auf Teneriffa",
      shortTitle: "Voge 525 DSX mieten (1 Tag)",
      summary:
        "Die vielseitigste Adventure-Maschine für A2-Führerscheininhaber. Ideal, um die Insel in völliger Freiheit zu entdecken.",
      duration: "24 Stunden",
      sections: [
        {
          title: "Mieten Sie eine Voge 525 DSX",
          body: "Eine der komfortabelsten Adventure-Maschinen auf dem Markt – perfekt für Teide, Anaga, Los Gigantes oder Garachico.",
        },
        { title: "Die Miete beinhaltet", list: rentalIncludesDe },
        { title: "Optionale Extras", list: rentalExtrasDe },
        {
          title: "Voraussetzungen",
          list: [
            "Führerschein der Klasse A2",
            "Mindestalter: 21 Jahre",
            "Mindestens 2 Jahre Erfahrung",
            "Personalausweis oder Reisepass",
          ],
        },
      ],
      conditions: [...rentalConditionsDe, "Je nach Verfügbarkeit."],
    },
    9001: {
      title: "Degustationsmenü für zwei mit Meerblick an der Playa del Duque",
      shortTitle: "Degustationsmenü für 2",
      summary:
        "Sechs Gänge kanarischer Marktküche und eine Flasche Weißwein aus Teneriffa, mit Blick auf den Atlantik.",
      duration: "2 Stunden",
      sections: [
        {
          title: "Leistungen",
          list: [
            "Aperitif zur Begrüßung",
            "6 Gänge zum Teilen",
            "Hausgemachtes Dessert",
            "1 Flasche Weißwein DO Abona",
            "Wasser und Kaffee",
          ],
        },
      ],
      conditions: stdDe(["Gültig von Montag bis Donnerstag.", "Nicht mit anderen Aktionen kombinierbar."]),
    },
    9002: {
      title: "Kanarisches Essen im Guachinche für 4 mit Hauswein",
      shortTitle: "Guachinche für 4",
      summary:
        "Ziegenfleisch, Schweinerippchen mit Ananas, Papas arrugadas mit Mojo und eine Karaffe Wein aus eigenem Anbau.",
      sections: [
        {
          title: "Leistungen",
          list: [
            "Vorspeise: gegrillter Käse mit Mojo",
            "2 Hauptgerichte nach Wahl",
            "Papas arrugadas",
            "Karaffe Wein oder Softdrinks",
            "Dessert",
          ],
        },
      ],
      conditions: stdDe(["Gültig von Mittwoch bis Sonntag."]),
    },
    9003: {
      title: "5 Tapas und 2 Gläser Wein in Santa Cruz",
      shortTitle: "5 Tapas + 2 Gläser",
      summary: "Kreative Tapas mit kanarischen Produkten in der Calle La Noria.",
      sections: [{ title: "Leistungen", list: ["5 Tapas des Küchenchefs", "2 Gläser kanarischer Wein"] }],
      conditions: stdDe(),
    },
    9004: {
      title: "2 Sundowner-Cocktails auf einer Rooftop-Bar in Las Américas",
      shortTitle: "2 Rooftop-Cocktails",
      summary:
        "Zwei Signature-Cocktails und Nachos zum Teilen, während die Sonne hinter La Gomera versinkt.",
      sections: [
        {
          title: "Leistungen",
          list: ["2 Cocktails von der Signature-Karte", "Nachos zum Teilen", "DJ-Musik ab 19:00 Uhr"],
        },
      ],
      conditions: stdDe(["Täglich gültig von 17:00 bis 20:00 Uhr."]),
    },
    9005: {
      title: "Weingutbesuch und Probe von 5 kanarischen Weinen im Orotava-Tal",
      shortTitle: "Probe von 5 kanarischen Weinen",
      summary:
        "Ein Spaziergang durch Terrassenweinberge, der Fasskeller und eine Weinprobe mit Käse von der Insel.",
      duration: "1,5 Stunden",
      sections: [
        {
          title: "Leistungen",
          list: ["Führung durch Weinberg und Weingut", "Probe von 5 Weinen", "Kanarische Käseplatte"],
        },
      ],
      conditions: stdDe(),
    },
    9006: {
      title: "Süßes Frühstück für zwei in einer handwerklichen Konditorei in La Laguna",
      shortTitle: "Süßes Frühstück für 2",
      summary: "Zwei Spezialitätenkaffees, frisch gepresster Saft und zwei Stück Kuchen des Tages.",
      sections: [
        {
          title: "Leistungen",
          list: ["2 Spezialitätenkaffees", "2 frisch gepresste Säfte", "2 Stück Kuchen"],
        },
      ],
      conditions: stdDe(["Keine vorherige Reservierung nötig."]),
    },
    9007: {
      title: "2 Becher hausgemachtes Eis mit kanarischen Früchten in Los Cristianos",
      shortTitle: "2 Becher hausgemachtes Eis",
      summary:
        "Banane, Gofio, Mango oder Mandel: Eis, das jeden Morgen direkt an der Promenade hergestellt wird.",
      sections: [
        {
          title: "Leistungen",
          list: ["2 mittlere Becher mit 3 Sorten", "Topping nach Wahl"],
        },
      ],
      conditions: stdDe(["Keine vorherige Reservierung nötig."]),
    },
    9008: {
      title: "Spa-Rundgang + 30-minütige Massage für zwei in Costa Adeje",
      shortTitle: "Spa + Massage für 2",
      summary:
        "Wasserrundgang, Sauna und Dampfbad, danach eine entspannende Massage im Doppel-Behandlungsraum.",
      duration: "2 Stunden",
      sections: [
        {
          title: "Leistungen",
          list: [
            "90-minütiger Spa-Rundgang",
            "30-minütige Entspannungsmassage pro Person",
            "Kräutertee und Obst",
            "Bademantel und Badeschuhe",
          ],
        },
      ],
      conditions: stdDe(["Badebekleidung ist erforderlich."]),
    },
    9009: {
      title: "60-minütige Hot-Stone-Massage in Puerto de la Cruz",
      shortTitle: "Hot-Stone-Massage 60'",
      summary: "Ganzkörpermassage mit warmen Vulkansteinen und ätherischen Ölen.",
      duration: "60 Minuten",
      sections: [{ title: "Leistungen", list: ["60-minütige Massage", "Dusche und Tee"] }],
      conditions: stdDe(),
    },
    9010: {
      title: "Schnuppertauchen mit Schildkröten in Los Cristianos",
      shortTitle: "Schnuppertauchen",
      summary:
        "Ihr erster Tauchgang mit PADI-Instructor, ohne Vorkenntnisse, in einem Gebiet, in dem Schildkröten leben.",
      duration: "3 Stunden",
      sections: [
        {
          title: "Leistungen",
          list: [
            "Theorieeinheit",
            "40-minütiger Tauchgang auf 6 m",
            "Komplette Ausrüstung",
            "Unterwasserfotos",
          ],
        },
      ],
      conditions: stdDe(["Mindestalter: 10 Jahre.", "Sie müssen schwimmen können."]),
    },
    9011: {
      title: "Delfin- und Grindwalbeobachtung in Los Gigantes (3 Std.)",
      shortTitle: "Wal- und Delfinbeobachtung",
      summary:
        "Boot mit Glasboden, Baden in einer Bucht vor den Steilklippen und Essen an Bord.",
      duration: "3 Stunden",
      sections: [
        {
          title: "Leistungen",
          list: ["3-stündige Bootsfahrt", "Essen und Getränke an Bord", "Stopp zum Baden und Schnorcheln"],
        },
      ],
      conditions: stdDe(["Kinder von 2 bis 11 Jahren: gleicher Gutschein."]),
    },
    9012: {
      title: "Eintritt + 2 Drinks in einem Nachtclub in Las Américas",
      shortTitle: "Eintritt + 2 Drinks",
      summary: "Eintritt ohne Anstehen und zwei Drinks. Donnerstag bis Samstag.",
      sections: [
        {
          title: "Leistungen",
          list: ["Eintritt ohne Anstehen", "2 Drinks (Longdrink oder Bier)"],
        },
      ],
      conditions: stdDe(["Nur ab 18 Jahren.", "Gültig donnerstags, freitags und samstags."]),
    },
    9013: {
      title: "VIP-Tisch zum Geburtstag (8 Personen) mit Flasche und Torte",
      shortTitle: "VIP-Tisch zum Geburtstag",
      summary: "Reservierter Tisch, eine Premium-Flasche mit Softdrinks, Torte und Wunderkerzen.",
      sections: [
        {
          title: "Leistungen",
          list: ["VIP-Tisch für 8", "1 Premium-Flasche + 8 Softdrinks", "Geburtstagstorte"],
        },
      ],
      conditions: stdDe(["Bitte 72 Stunden im Voraus reservieren."]),
    },
    9014: {
      title: "Geführte Tapas-Tour durch La Laguna (4 Bars)",
      shortTitle: "Tapas-Tour in La Laguna",
      summary:
        "Vier Bars in der Altstadt mit einheimischem Guide – in jeder eine Tapa und ein Getränk.",
      duration: "3 Stunden",
      sections: [{ title: "Leistungen", list: ["Ortskundiger Guide", "4 Tapas", "4 Getränke"] }],
      conditions: stdDe(),
    },
  },
};
