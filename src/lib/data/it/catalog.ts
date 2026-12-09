import type { CatalogT } from "../../i18n/overlay-types";

// Catalogue overlay (it). Mirrors src/lib/data/en/catalog.ts; missing entries fall back to English.

const motoConditionsIt = [
  "Presentati 15 minuti prima della partenza.",
  "Devi portare la patente originale e un documento d'identità.",
  "Si consigliano scarpe chiuse e abbigliamento comodo.",
  "La guida può modificare il percorso per motivi di sicurezza o meteo.",
  "Soggetto a disponibilità.",
  "Cancellazione gratuita fino a 24 ore prima.",
];
const motoReqIt = [
  "Patente valida (A2 o A a seconda della moto).",
  "Età minima: 21 anni.",
  "Almeno 2 anni di esperienza alla guida di moto.",
  "Carta d'identità o passaporto.",
];
const tourIncludesIt = [
  "Moto premium (Voge 525 DSX o Voge 900 DSX in base alla prenotazione)",
  "Casco omologato, giacca e guanti",
  "Carburante",
  "Guida locale",
  "Bevanda e snack durante il percorso",
  "Soste per le foto",
  "Assicurazione base e assistenza",
  "Ricordo di Teide Moto Experience",
];
const rentalIncludesIt = [
  "Casco omologato",
  "Assicurazione base",
  "Assistenza stradale",
  "Moto revisionata",
  "Servizio personalizzato",
];
const rentalExtrasIt = ["Giacca: 5 €/giorno", "Guanti: 3 €/giorno"];
const rentalConditionsIt = [
  "Presentati 15 minuti prima dell'orario concordato.",
  "Devi mostrare la patente originale e un documento d'identità.",
  "La moto viene consegnata con il pieno e va restituita allo stesso modo.",
  "Non è consentito guidare fuori strada.",
];

const stdIt = (extra: string[] = []) => [
  "Prenotazione anticipata obbligatoria, indicando il numero d'ordine.",
  "Mostra il codice o il QR del buono al momento del servizio.",
  "Valido 90 giorni dall'acquisto.",
  ...extra,
];

export const catalog: CatalogT = {
  categories: {
    restaurantes: {
      label: "Cibo",
      name: "Ristoranti",
      seoTitle: "Offerte ristoranti a Tenerife: fino al 40% di sconto",
      h1: "Offerte ristoranti a Tenerife",
      intro:
        "Menù degustazione, cene vista mare, tapas e brunch scontati. Compri il buono, prenoti il tavolo e a tavola spendi meno.",
    },
    bebidas: {
      label: "Drink",
      name: "Drink e cocktail",
      seoTitle: "Cocktail e degustazioni di vino a Tenerife in offerta",
      h1: "Cocktail, vino e degustazioni a Tenerife",
      intro:
        "Rooftop, cantine e cocktail bar in tutta l'isola. Buoni per aperitivi al tramonto, degustazioni di vino canario e happy hour.",
    },
    dulces: {
      label: "Dolci",
      name: "Dolci e caffè",
      seoTitle: "Pasticcerie, gelaterie e caffè a Tenerife in offerta",
      h1: "Dolci, caffè e merende a Tenerife",
      intro:
        "Torte, gelato artigianale, colazioni e merende nelle migliori pasticcerie e caffetterie dell'isola.",
    },
    experiencias: {
      label: "Esperienze",
      name: "Esperienze e attività",
      seoTitle: "Attività a Tenerife in offerta: tour, moto e mare",
      h1: "Offerte su esperienze e attività a Tenerife",
      intro:
        "Tour sul Teide, giri in moto, immersioni, gite in barca e avvistamento di balene e delfini. Prenota con guide locali e risparmia.",
    },
    bienestar: {
      label: "Benessere",
      name: "Spa e benessere",
      seoTitle: "Benessere a Tenerife: massaggi e relax in offerta",
      h1: "Offerte benessere a Tenerife",
      intro:
        "Percorsi spa, massaggi di coppia e trattamenti di bellezza in hotel e centri benessere locali, a prezzo scontato.",
    },
    fiesta: {
      label: "Notte",
      name: "Vita notturna e feste",
      seoTitle: "Vita notturna a Tenerife: discoteche e tavoli VIP scontati",
      h1: "Vita notturna a Tenerife",
      intro:
        "Ingressi, tavoli VIP e drink a Las Américas, Santa Cruz e La Laguna. Idee per uscire la sera senza spendere troppo.",
    },
  },
  zones: {
    "costa-adeje": {
      intro:
        "Hotel, spiagge tranquille e alcuni dei migliori ristoranti del sud. Da qui partono molte escursioni sul Teide e in mare.",
      highlights: ["Playa del Duque", "La Caleta", "Siam Park a due passi", "Partenze in barca da Puerto Colón"],
    },
    "los-cristianos": {
      intro:
        "Un ex villaggio di pescatori con lungomare, traghetti per La Gomera e locali all'aperto sempre animati. Ideale per il pesce fresco e le gite in barca.",
      highlights: ["Lungomare", "Spiaggia di Las Vistas", "Traghetto per La Gomera"],
    },
    "playa-de-las-americas": {
      intro:
        "Il cuore della movida dell'isola. Terrazze, cocktail bar e discoteche a pochi passi dalla spiaggia.",
      highlights: ["Las Verónicas", "Golden Mile", "Playa de Troya"],
    },
    "los-gigantes": {
      intro:
        "Scogliere alte 600 metri che scendono a picco sul mare. Il posto migliore per vedere delfini e globicefali dalla barca.",
      highlights: ["Scogliere", "Avvistamento di balene e delfini", "Puerto Santiago"],
    },
    "el-medano": {
      intro:
        "Vento costante, kitesurf e windsurf. Un'atmosfera giovane e rilassata accanto alla Montaña Roja.",
      highlights: ["Kitesurf", "Montaña Roja", "Spiaggia di La Tejita"],
    },
    teide: {
      intro:
        "Il vulcano più alto della Spagna e Patrimonio dell'Umanità UNESCO. Giri in moto, escursioni guidate e osservazione delle stelle.",
      highlights: ["Funivia", "Roques de García", "Osservazione delle stelle"],
    },
    "puerto-de-la-cruz": {
      intro:
        "Un classico del nord, con centro storico, piscine di acqua di mare e ristoranti di cucina canaria.",
      highlights: ["Lago Martiánez", "Centro storico", "Playa Jardín"],
    },
    "la-orotava": {
      intro:
        "Case con balconi in legno, guachinche e cantine nella valle più verde dell'isola.",
      highlights: ["Casa de los Balcones", "Guachinche", "Valle de La Orotava"],
    },
    garachico: {
      intro:
        "Un paese storico ricostruito sulla lava, con piscine naturali e un percorso che lo collega a Icod de los Vinos.",
      highlights: ["El Caletón", "Drago di Icod", "Centro storico"],
    },
    "santa-cruz-de-tenerife": {
      intro:
        "La capitale: shopping, mercato gastronomico, gastrobar e la spiaggia di Las Teresitas a dieci minuti.",
      highlights: ["Mercato di Nuestra Señora de África", "Las Teresitas", "Auditorio"],
    },
    "la-laguna": {
      intro:
        "Città universitaria e Patrimonio dell'Umanità UNESCO. Tapas, bar e vita notturna lungo le vie pedonali.",
      highlights: ["Centro storico UNESCO", "Zona dei locali", "Porta d'accesso ad Anaga"],
    },
    anaga: {
      intro:
        "Bosco di laurisilva, belvedere e strade tortuose. Riserva della Biosfera e paradiso per escursionisti e motociclisti.",
      highlights: ["Cruz del Carmen", "Taganana", "Roque de las Bodegas"],
    },
  },
  vendors: {
    "teide-moto-experience": {
      description:
        "Noleggio moto Voge e tour guidati sulle strade più belle di Tenerife: Teide, Anaga, la costa sud e l'itinerario di Icod e Garachico. Gruppi piccoli e guide locali.",
      hours: "lun–dom, 9:00–19:00",
    },
    "la-terraza-del-duque": {
      description:
        "Cucina canaria di mercato con vista su Playa del Duque. Pesce del giorno e piatti di riso.",
      hours: "12:30–23:00",
    },
    "guachinche-el-lagar": {
      description:
        "Guachinche a conduzione familiare con vino di produzione propria, carne di capra e papas arrugadas (patate con la buccia grinzosa).",
      hours: "mer–dom, 12:00–22:00",
    },
    "sabor-santa-cruz": {
      description:
        "Tapas creative in Calle La Noria. Prodotti canari con un tocco fusion.",
      hours: "13:00–00:00",
    },
    "sunset-rooftop-americas": {
      description:
        "Cocktail bar sul tetto con DJ al tramonto e vista su La Gomera.",
      hours: "17:00–02:00",
    },
    "bodega-valle-norte": {
      description:
        "Cantina di famiglia con vigneti terrazzati. Visite guidate e degustazioni di vino canario.",
      hours: "mar–sab, 10:00–18:00",
    },
    "dulce-laguna": {
      description:
        "Pasticceria artigianale e caffè specialty nel centro storico di La Laguna.",
      hours: "8:00–20:30",
    },
    "helados-la-playa": {
      description:
        "Gelato artigianale con frutta canaria: banana, gofio, mango e mandorla.",
      hours: "11:00–23:00",
    },
    "oceano-spa": {
      description:
        "Spa d'hotel con percorso acquatico, sauna, bagno turco e cabine per trattamenti di coppia.",
      hours: "10:00–20:00",
    },
    "zen-puerto": {
      description:
        "Massaggi terapeutici, pietre calde e riflessologia nel centro di Puerto de la Cruz.",
      hours: "10:00–21:00",
    },
    "azul-buceo": {
      description:
        "Centro immersioni PADI. Battesimi del mare, immersioni con le tartarughe e corsi.",
      hours: "8:30–18:00",
    },
    "gigantes-sea-tours": {
      description:
        "Gite in barca con fondo di vetro: delfini, globicefali e un bagno davanti alle scogliere.",
      hours: "Partenze alle 10:00, 13:00 e 16:00",
    },
    "noche-americas": {
      description:
        "Discoteca con tavoli VIP, terrazza e serate house e reggaeton.",
      hours: "gio–sab, 23:30–06:00",
    },
    "la-laguna-tapas-tour": {
      description:
        "Giro guidato di bar e tapas nel centro storico di La Laguna.",
      hours: "ven–sab, ore 20:00",
    },
  },
  offers: {
    7795: {
      title: "Tour guidato in moto sul Teide | L'esperienza definitiva a Tenerife",
      shortTitle: "Tour in moto sul Teide",
      summary:
        "Dalla costa fino al Parco Nazionale del Teide con una guida locale, tra pinete canarie, belvedere e paesaggi vulcanici.",
      duration: "4–5 ore",
      sections: [
        {
          title: "Scopri il Teide su due ruote",
          body: "Percorri alcune delle strade più spettacolari di Tenerife con una guida locale. Saliamo dalla costa al Parco Nazionale del Teide, tra pinete canarie e belvedere, con soste per le foto e per conoscere la storia di questo paesaggio Patrimonio dell'Umanità.",
        },
        { title: "Il tour include", list: tourIncludesIt },
        {
          title: "Percorso indicativo",
          body: "Costa Adeje → Vilaflor → Parco Nazionale del Teide → Roques e belvedere → Chío → Costa Adeje. Il percorso può cambiare per motivi meteo o di sicurezza.",
        },
        { title: "Requisiti", list: motoReqIt },
      ],
      conditions: motoConditionsIt,
    },
    7802: {
      title: "Tour guidato in moto ad Anaga | Boschi, belvedere e strade uniche",
      shortTitle: "Tour in moto ad Anaga",
      summary:
        "Laurisilva, curve e belvedere sull'Atlantico nel massiccio di Anaga, Riserva della Biosfera.",
      duration: "Giornata intera",
      sections: [
        {
          title: "Anaga in moto",
          body: "Una giornata sulle strade di montagna del massiccio di Anaga: bosco di laurisilva, Cruz del Carmen, Pico del Inglés e la discesa verso la costa nord. Uno dei percorsi in moto più belli d'Europa.",
        },
        { title: "Il tour include", list: tourIncludesIt },
        { title: "Requisiti", list: motoReqIt },
      ],
      conditions: motoConditionsIt,
    },
    7805: {
      title: "Tour guidato in moto sulla costa sud | Scogliere di Los Gigantes e strade panoramiche",
      shortTitle: "Tour in moto sulla costa sud",
      summary:
        "Strade panoramiche attraverso il sud-ovest fino alle scogliere di Los Gigantes, con soste ai belvedere.",
      duration: "3–4 ore",
      sections: [
        {
          title: "La costa sud in moto",
          body: "Un percorso breve e molto panoramico: partiamo da Costa Adeje verso Guía de Isora e Santiago del Teide e finiamo davanti alle scogliere di Los Gigantes.",
        },
        { title: "Il tour include", list: tourIncludesIt },
        { title: "Requisiti", list: motoReqIt },
      ],
      conditions: motoConditionsIt,
    },
    7813: {
      title: "Tour guidato in moto a Icod de los Vinos e Garachico | L'itinerario più autentico di Tenerife",
      shortTitle: "Tour in moto a Icod e Garachico",
      summary:
        "Il Drago millenario di Icod, il paese storico di Garachico e le piscine di El Caletón, attraversando l'isola in moto.",
      duration: "5 ore",
      sections: [
        {
          title: "L'itinerario più autentico",
          body: "Passando per Santiago del Teide arriviamo al nord per visitare Icod de los Vinos e il suo Drago millenario, poi scendiamo a Garachico, il paese rinato sulla lava.",
        },
        { title: "Il tour include", list: tourIncludesIt },
        { title: "Requisiti", list: motoReqIt },
      ],
      conditions: motoConditionsIt,
    },
    7768: {
      title: "Noleggio moto Voge 900 DSX a Tenerife",
      shortTitle: "Noleggio Voge 900 DSX (1 giorno)",
      summary:
        "Una moto adventure da 900 cc, comoda e potente, per scoprire Tenerife con i tuoi tempi.",
      duration: "24 ore",
      sections: [
        {
          title: "Tenerife con i tuoi tempi",
          body: "La moto ti viene consegnata controllata, pulita e pronta per il Teide, Anaga, Los Gigantes o Garachico.",
        },
        { title: "Il noleggio include", list: rentalIncludesIt },
        { title: "Extra facoltativi", list: rentalExtrasIt },
        {
          title: "Requisiti",
          list: [
            "Patente di categoria A",
            "Età minima: 21 anni",
            "Almeno 2 anni di esperienza",
            "Carta d'identità o passaporto",
          ],
        },
      ],
      conditions: [
        ...rentalConditionsIt,
        "Il conducente è responsabile di eventuali multe o infrazioni durante il noleggio.",
        "Soggetto a disponibilità.",
      ],
    },
    7762: {
      title: "Noleggio moto Voge 525 DSX a Tenerife",
      shortTitle: "Noleggio Voge 525 DSX (1 giorno)",
      summary:
        "La moto adventure più versatile per chi ha la patente A2. Ideale per girare l'isola in totale libertà.",
      duration: "24 ore",
      sections: [
        {
          title: "Noleggia una Voge 525 DSX",
          body: "Una delle moto adventure più comode sul mercato, perfetta per il Teide, Anaga, Los Gigantes o Garachico.",
        },
        { title: "Il noleggio include", list: rentalIncludesIt },
        { title: "Extra facoltativi", list: rentalExtrasIt },
        {
          title: "Requisiti",
          list: [
            "Patente di categoria A2",
            "Età minima: 21 anni",
            "Almeno 2 anni di esperienza",
            "Carta d'identità o passaporto",
          ],
        },
      ],
      conditions: [...rentalConditionsIt, "Soggetto a disponibilità."],
    },
    9001: {
      title: "Menù degustazione per due vista mare a Playa del Duque",
      shortTitle: "Menù degustazione per 2",
      summary:
        "Sei portate di cucina canaria di mercato e una bottiglia di vino bianco di Tenerife, davanti all'Atlantico.",
      duration: "2 ore",
      sections: [
        {
          title: "Cosa include",
          list: [
            "Aperitivo di benvenuto",
            "6 piatti da condividere",
            "Dolce fatto in casa",
            "1 bottiglia di vino bianco DO Abona",
            "Acqua e caffè",
          ],
        },
      ],
      conditions: stdIt(["Valido dal lunedì al giovedì.", "Non cumulabile con altre promozioni."]),
    },
    9002: {
      title: "Pranzo canario in un guachinche per 4 con vino della casa",
      shortTitle: "Guachinche per 4",
      summary:
        "Carne di capra, costine di maiale con pannocchia, papas arrugadas con mojo e una caraffa di vino di produzione propria.",
      sections: [
        {
          title: "Cosa include",
          list: [
            "Antipasto di formaggio alla piastra con mojo",
            "2 secondi a scelta",
            "Papas arrugadas",
            "Caraffa di vino o bibite",
            "Dolce",
          ],
        },
      ],
      conditions: stdIt(["Valido dal mercoledì alla domenica."]),
    },
    9003: {
      title: "5 tapas e 2 calici di vino a Santa Cruz",
      shortTitle: "5 tapas + 2 calici",
      summary: "Tapas creative con prodotti canari in Calle La Noria.",
      sections: [{ title: "Cosa include", list: ["5 tapas dello chef", "2 calici di vino canario"] }],
      conditions: stdIt(),
    },
    9004: {
      title: "2 cocktail al tramonto su un rooftop a Las Américas",
      shortTitle: "2 cocktail in rooftop",
      summary:
        "Due cocktail d'autore e nachos da condividere mentre il sole tramonta dietro La Gomera.",
      sections: [
        {
          title: "Cosa include",
          list: ["2 cocktail d'autore a scelta dalla carta", "Nachos da condividere", "Musica con DJ dalle 19:00"],
        },
      ],
      conditions: stdIt(["Valido tutti i giorni dalle 17:00 alle 20:00."]),
    },
    9005: {
      title: "Visita in cantina e degustazione di 5 vini canari nella Valle de La Orotava",
      shortTitle: "Degustazione di 5 vini canari",
      summary:
        "Una passeggiata tra i vigneti terrazzati, la sala delle botti e una degustazione accompagnata da formaggi dell'isola.",
      duration: "1 ora e mezza",
      sections: [
        {
          title: "Cosa include",
          list: ["Visita guidata del vigneto e della cantina", "Degustazione di 5 vini", "Tagliere di formaggi canari"],
        },
      ],
      conditions: stdIt(),
    },
    9006: {
      title: "Colazione dolce per due in una pasticceria artigianale a La Laguna",
      shortTitle: "Colazione dolce per 2",
      summary: "Due caffè specialty, spremuta fresca e due fette della torta del giorno.",
      sections: [
        {
          title: "Cosa include",
          list: ["2 caffè specialty", "2 spremute fresche", "2 fette di torta"],
        },
      ],
      conditions: stdIt(["Non serve prenotare."]),
    },
    9007: {
      title: "2 coppette di gelato artigianale alla frutta canaria a Los Cristianos",
      shortTitle: "2 coppette di gelato artigianale",
      summary:
        "Banana, gofio, mango o mandorla: gelato preparato ogni mattina sul lungomare.",
      sections: [
        {
          title: "Cosa include",
          list: ["2 coppette medie con 3 gusti", "Topping a scelta"],
        },
      ],
      conditions: stdIt(["Non serve prenotare."]),
    },
    9008: {
      title: "Percorso spa + massaggio di 30 minuti per due a Costa Adeje",
      shortTitle: "Spa + massaggio per 2",
      summary:
        "Percorso acquatico, sauna e bagno turco, seguiti da un massaggio rilassante in cabina doppia.",
      duration: "2 ore",
      sections: [
        {
          title: "Cosa include",
          list: [
            "Percorso spa di 90 minuti",
            "Massaggio rilassante di 30 minuti a persona",
            "Tisana e frutta",
            "Accappatoio e ciabattine",
          ],
        },
      ],
      conditions: stdIt(["Costume da bagno obbligatorio."]),
    },
    9009: {
      title: "Massaggio con pietre calde di 60 minuti a Puerto de la Cruz",
      shortTitle: "Massaggio pietre calde 60'",
      summary: "Massaggio total body con pietre vulcaniche calde e oli essenziali.",
      duration: "60 minuti",
      sections: [{ title: "Cosa include", list: ["Massaggio di 60 minuti", "Doccia e tè"] }],
      conditions: stdIt(),
    },
    9010: {
      title: "Battesimo del mare con le tartarughe a Los Cristianos",
      shortTitle: "Battesimo del mare",
      summary:
        "La tua prima immersione con un istruttore PADI, senza esperienza, in una zona dove vivono le tartarughe.",
      duration: "3 ore",
      sections: [
        {
          title: "Cosa include",
          list: [
            "Lezione teorica",
            "Immersione di 40 minuti a 6 m",
            "Attrezzatura completa",
            "Foto subacquee",
          ],
        },
      ],
      conditions: stdIt(["Età minima: 10 anni.", "Devi saper nuotare."]),
    },
    9011: {
      title: "Avvistamento di delfini e globicefali a Los Gigantes (3 h)",
      shortTitle: "Avvistamento di balene e delfini",
      summary:
        "Barca con fondo di vetro, bagno in una caletta ai piedi delle scogliere e qualcosa da mangiare a bordo.",
      duration: "3 ore",
      sections: [
        {
          title: "Cosa include",
          list: ["Gita in barca di 3 ore", "Cibo e bevande a bordo", "Sosta per bagno e snorkeling"],
        },
      ],
      conditions: stdIt(["I bambini dai 2 agli 11 anni hanno bisogno di un proprio buono, allo stesso prezzo."]),
    },
    9012: {
      title: "Ingresso + 2 drink in una discoteca a Las Américas",
      shortTitle: "Ingresso + 2 drink",
      summary: "Ingresso senza fila e due drink. Dal giovedì al sabato.",
      sections: [
        {
          title: "Cosa include",
          list: ["Ingresso senza fila", "2 drink (cocktail o birra)"],
        },
      ],
      conditions: stdIt(["Solo maggiorenni.", "Valido giovedì, venerdì e sabato."]),
    },
    9013: {
      title: "Tavolo VIP per un compleanno (8 persone) con bottiglia e torta",
      shortTitle: "Tavolo VIP compleanno",
      summary: "Tavolo riservato, bottiglia premium con mixer, torta e candeline scintillanti.",
      sections: [
        {
          title: "Cosa include",
          list: ["Tavolo VIP per 8", "1 bottiglia premium + 8 mixer", "Torta di compleanno"],
        },
      ],
      conditions: stdIt(["Prenota con 72 ore di anticipo."]),
    },
    9014: {
      title: "Giro guidato di tapas a La Laguna (4 bar)",
      shortTitle: "Giro di tapas a La Laguna",
      summary:
        "Quattro bar del centro storico con una guida locale: in ognuno, una tapa e un drink.",
      duration: "3 ore",
      sections: [{ title: "Cosa include", list: ["Guida locale", "4 tapas", "4 drink"] }],
      conditions: stdIt(),
    },
  },
};
