import type { ZoneGuidesT } from "../../i18n/overlay-types";

// Zone and district guides (it). Mirrors the English texts in src/lib/data/zone-guides.ts.
export const guides: ZoneGuidesT = {
  zones: {
    "costa-adeje": {
      metaTitle: "Cosa fare a Costa Adeje: spiagge, barche e ristoranti",
      metaDesc: "Cosa fare a Costa Adeje: spiagge, gite in barca da Puerto Colón, Siam Park, spa e dove mangiare. Guida a La Caleta, El Duque, Fañabé e San Eugenio.",
      lead: "Costa Adeje è l'angolo più tranquillo e curato del sud. Spiagge di sabbia, un lungomare che la percorre da un capo all'altro e quasi tutte le gite in mare partono da qui.",
      sections: [
        {
          h: "Cosa fare a Costa Adeje",
          p: [
            "Il lungomare collega La Caleta, Playa del Duque, Fañabé, Torviscas e Puerto Colón. Lo percorri a piedi in una mattinata, fermandoti a fare il bagno dove vuoi.",
            "Da Puerto Colón partono le barche per avvistare balene e delfini, i catamarani e le uscite di pesca. Siam Park e Aqualand sono a pochi minuti in auto o in taxi.",
            "Se ti va un'escursione, il Barranco del Infierno parte dal centro di Adeje. Gli accessi sono limitati, quindi prenota prima.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Attività a Costa Adeje" },
            { href: "/tenerife/costa-adeje/bienestar", label: "Spa a Costa Adeje" },
          ],
        },
        {
          h: "Ristoranti e dove mangiare",
          p: [
            "Trovi cucina canaria, pesce fresco, ristoranti italiani, steakhouse e terrazze d'hotel. I prezzi sono più alti intorno a Playa del Duque e calano un po' verso Torviscas.",
            "Per il pesce in riva al mare, La Caleta è la scelta classica. Per una cena con vista, scegli una terrazza rivolta verso La Gomera e arriva prima del tramonto.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Offerte ristoranti a Costa Adeje" },
            { href: "/donde-comer-en-tenerife", label: "Dove mangiare a Tenerife" },
          ],
        },
        {
          h: "Costa Adeje zona per zona",
          p: [
            "La Caleta è l'antico villaggio di pescatori. Playa del Duque è la zona più esclusiva. Fañabé è la lunga spiaggia per famiglie. San Eugenio si trova accanto a Puerto Colón e all'Aqualand.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio" },
          ],
        },
        {
          h: "Come arrivare e spostarsi",
          p: [
            "L'aeroporto di Tenerife Sud è a circa 20 minuti sulla TF-1. Da Tenerife Nord ci vuole più o meno un'ora.",
            "Gli autobus TITSA (le «guaguas») collegano Costa Adeje con Los Cristianos, Las Américas e Santa Cruz. All'interno della zona il modo più comodo è andare a piedi.",
          ],
        },
      ],
      faq: [
        { q: "Cosa fare a Costa Adeje con i bambini?", a: "Siam Park e Aqualand, l'acqua calma della spiaggia di Fañabé e una gita in barca da Puerto Colón per vedere i delfini." },
        { q: "Cosa si può fare gratis a Costa Adeje?", a: "Passeggiare sul lungomare da La Caleta a Puerto Colón, fare il bagno nelle sue spiagge e guardare il sole tramontare dietro La Gomera." },
        { q: "Com'è Costa Adeje di sera?", a: "Soprattutto cene su una terrazza fronte mare e un drink intorno a Puerto Colón. Per le discoteche, Las Verónicas a Playa de las Américas è a 10 minuti." },
        { q: "Come arrivo a Costa Adeje dall'aeroporto?", a: "Da Tenerife Sud sono circa 20 minuti sulla TF-1, in auto, in taxi o con l'autobus TITSA." },
      ],
    },
    "los-cristianos": {
      metaTitle: "Cosa fare a Los Cristianos: spiagge, barche e ristoranti",
      metaDesc: "Cosa fare a Los Cristianos: spiaggia di Las Vistas, traghetto per La Gomera, gite in barca, immersioni e ristoranti di pesce. Come arrivare, bambini e sera.",
      lead: "Los Cristianos è nata come villaggio di pescatori e il porto lo ricorda ancora. Oggi ha due spiagge di sabbia, un lungomare vivace e il traghetto per La Gomera.",
      sections: [
        {
          h: "Cosa fare a Los Cristianos",
          p: [
            "Playa de Las Vistas è ampia e ha acque calme, ideale con i bambini. La spiaggia del paese, accanto al porto, è più piccola e frequentata dalla gente del posto.",
            "Dal porto partono le barche per l'avvistamento di cetacei e il traghetto per La Gomera, che puoi visitare in giornata. I diving center organizzano battesimi del mare e immersioni dalla barca.",
            "Il lungomare prosegue fino a Playa de las Américas. La Montaña de Guaza ha un sentiero con vista su tutta la costa.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/experiencias", label: "Attività a Los Cristianos" },
            { href: "/planes-con-ninos-tenerife", label: "Tenerife con i bambini" },
          ],
        },
        {
          h: "Ristoranti a Los Cristianos",
          p: [
            "Vicino al porto la specialità sono pesce e frutti di mare. Nelle vie dietro il lungomare trovi bar di tapas, pizzerie e cucina internazionale a prezzi più bassi.",
            "Un gelato sul lungomare dopo pranzo è quasi d'obbligo.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/restaurantes", label: "Offerte ristoranti a Los Cristianos" },
            { href: "/tenerife/los-cristianos/dulces", label: "Gelati e dolci a Los Cristianos" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "L'aeroporto di Tenerife Sud è a circa 15 minuti sulla TF-1. La stazione degli autobus TITSA ha linee per Santa Cruz, Costa Adeje e Los Gigantes.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Cosa fare a Los Cristianos con i bambini?", a: "La spiaggia di Las Vistas, una gita in barca per vedere i delfini e un gelato sul lungomare. Siam Park è a circa 10 minuti in auto." },
        { q: "Si può visitare La Gomera in giornata da Los Cristianos?", a: "Sì. I traghetti partono dal porto di Los Cristianos e arrivano a San Sebastián de La Gomera. Controlla gli orari prima di andare." },
        { q: "Com'è Los Cristianos di sera?", a: "Cena sul lungomare e un drink sulle terrazze. Per le discoteche, Las Verónicas a Playa de las Américas è a pochi passi." },
      ],
    },
    "playa-de-las-americas": {
      metaTitle: "Cosa fare a Playa de las Américas: vita notturna e cibo",
      metaDesc: "Cosa fare a Playa de las Américas: spiagge da surf, Las Verónicas, movida, ristoranti e idee per il giorno. Come arrivare e consigli per uscire la sera.",
      lead: "Playa de las Américas è la zona più animata del sud. Di giorno spiaggia e surf, di sera terrazze, cocktail bar e discoteche a pochi passi dal mare.",
      sections: [
        {
          h: "Di giorno",
          p: [
            "Playa de Troya e Playa del Camisón sono le più comode per fare il bagno. Intorno a El Conquistador e La Izquierda ci sono onde e scuole di surf.",
            "Siam Park è proprio accanto, tra Las Américas e Costa Adeje. Le barche per l'avvistamento di cetacei partono da Los Cristianos e da Puerto Colón.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/experiencias", label: "Attività a Las Américas" },
          ],
        },
        {
          h: "Vita notturna",
          p: [
            "Las Verónicas è la striscia di discoteche e bar affacciati sulla spiaggia. La Golden Mile ha terrazze e musica dal vivo.",
            "Qui si esce tardi. Molti locali non si riempiono prima dell'una.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/fiesta", label: "Vita notturna a Playa de las Américas" },
            { href: "/tenerife/playa-de-las-americas/bebidas", label: "Cocktail e rooftop bar" },
            { href: "/que-hacer-en-tenerife-de-noche", label: "Tenerife di sera" },
          ],
        },
        {
          h: "Ristoranti a Playa de las Américas",
          p: [
            "La maggior parte dei menù è internazionale e pensata per i turisti. Per la cucina canaria, allontanati un paio di strade dal lungomare o fai un salto a Los Cristianos.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/restaurantes", label: "Offerte ristoranti a Las Américas" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "L'aeroporto di Tenerife Sud è a circa 20 minuti sulla TF-1. Gli autobus TITSA fermano sul viale principale e collegano Santa Cruz e il resto del sud.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Dove si esce la sera a Playa de las Américas?", a: "Il cuore della movida è Las Verónicas, con discoteche e bar. Prima, cena su una terrazza del lungomare." },
        { q: "Cosa fare a Playa de las Américas quando piove?", a: "Al sud piove di rado, ma se capita una spa o un'esperienza gastronomica sono un'ottima idea. Guarda i nostri consigli per i giorni di pioggia." },
        { q: "Si può fare surf a Playa de las Américas?", a: "Sì. È una delle zone di surf più famose dell'isola, con scuole per principianti." },
      ],
    },
    "los-gigantes": {
      metaTitle: "Cosa fare a Los Gigantes: scogliere e avvistamento cetacei",
      metaDesc: "Cosa fare a Los Gigantes: gite in barca sotto le scogliere, avvistamento di balene e delfini, Playa de la Arena e Masca. Come arrivare dal sud.",
      lead: "Los Gigantes è un piccolo paese ai piedi di scogliere che scendono a picco sul mare. È uno dei posti migliori d'Europa per vedere balene e delfini.",
      sections: [
        {
          h: "Cosa fare a Los Gigantes",
          p: [
            "L'esperienza principale è la gita in barca dal porticciolo. Vedi le scogliere dal basso e, quasi sempre, globicefali e delfini che vivono tutto l'anno tra Tenerife e La Gomera.",
            "Playa de la Arena, a Puerto Santiago, è una spiaggia di sabbia nera che di solito ha la bandiera blu. Il belvedere di Archipenque offre la vista classica sulle scogliere.",
          ],
          links: [
            { href: "/tenerife/los-gigantes/experiencias", label: "Gite in barca e attività a Los Gigantes" },
          ],
        },
        {
          h: "Dove mangiare",
          p: [
            "Intorno al porto trovi ristoranti di pesce e terrazze per il tramonto. L'atmosfera è molto più tranquilla che nel resto del sud.",
          ],
          links: [{ href: "/tenerife/los-gigantes/restaurantes", label: "Ristoranti a Los Gigantes" }],
        },
        {
          h: "Come arrivare e dintorni",
          p: [
            "È a circa 30 minuti in auto da Costa Adeje e a circa 40 dall'aeroporto di Tenerife Sud. Gli autobus TITSA partono da Los Cristianos e Playa de las Américas.",
            "Masca, il borgo nel burrone, è a mezz'ora su una strada di montagna. Garachico e il nord sono a circa 40 minuti.",
          ],
          links: [
            { href: "/tenerife/garachico", label: "Garachico" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Quando si vedono i delfini a Los Gigantes?", a: "Tutto l'anno. Globicefali e tursiopi vivono in questa zona. Il mare di solito è più calmo al mattino." },
        { q: "Come scelgo la barca per l'avvistamento di cetacei?", a: "Cerca operatori con il marchio di avvistamento responsabile: rispettano le distanze e i tempi con gli animali." },
        { q: "Cosa fare a Los Gigantes con i bambini?", a: "Una breve gita in barca, Playa de la Arena e le piscine di acqua di mare accanto al porto." },
      ],
    },
    "el-medano": {
      metaTitle: "Cosa fare a El Médano: kitesurf, spiagge e Montaña Roja",
      metaDesc: "Cosa fare a El Médano: kitesurf e windsurf, Montaña Roja, spiaggia di La Tejita e terrazze dall'atmosfera rilassata. A 10 minuti dall'aeroporto Tenerife Sud.",
      lead: "El Médano è un paese di mare dove il vento soffia quasi ogni giorno. Ha un'atmosfera giovane, tanti sport acquatici e meno grandi hotel del resto del sud.",
      sections: [
        {
          h: "Cosa fare a El Médano",
          p: [
            "È uno dei posti migliori d'Europa per il kitesurf e il windsurf. Le scuole organizzano lezioni per principianti e noleggiano l'attrezzatura.",
            "La Montaña Roja è una riserva naturale con un breve sentiero fino in cima. Dall'altro lato c'è La Tejita, una lunga spiaggia poco edificata.",
          ],
          links: [{ href: "/tenerife/el-medano/experiencias", label: "Attività a El Médano" }],
        },
        {
          h: "Mangiare e bere",
          p: [
            "La piazza e il lungomare hanno terrazze, caffè e locali di cucina semplice. L'atmosfera è informale, con tanta gente del posto e surfisti.",
          ],
          links: [
            { href: "/tenerife/el-medano/restaurantes", label: "Ristoranti a El Médano" },
            { href: "/tenerife/el-medano/bebidas", label: "Bar a El Médano" },
          ],
        },
        {
          h: "Come arrivare e consigli",
          p: [
            "È a circa 10 minuti dall'aeroporto di Tenerife Sud e a 25 da Los Cristianos. Gli autobus TITSA la collegano con Santa Cruz e il sud.",
            "Il vento si alza soprattutto il pomeriggio. Per una giornata di mare tranquilla, vai al mattino o scegli La Tejita nei giorni senza vento.",
          ],
          links: [{ href: "/tenerife/los-cristianos", label: "Los Cristianos" }],
        },
      ],
      faq: [
        { q: "Cosa fare a El Médano se non fai kitesurf?", a: "Salire sulla Montaña Roja, fare il bagno a La Tejita e passare il pomeriggio sulle terrazze intorno alla piazza." },
        { q: "A El Médano c'è molto vento?", a: "Sì, quasi tutto l'anno e soprattutto il pomeriggio. Per questo kitesurfisti e windsurfisti lo adorano." },
        { q: "Come arrivo a El Médano?", a: "In auto, circa 10 minuti dall'aeroporto di Tenerife Sud sulla TF-1. Ci arrivano anche gli autobus TITSA." },
      ],
    },
    teide: {
      metaTitle: "Cosa fare al Teide: funivia, sentieri e stelle",
      metaDesc: "Cosa fare nel Parco Nazionale del Teide: funivia, Roques de García, escursioni, percorsi in moto e osservazione delle stelle. Come salire e cosa portare.",
      lead: "Il Teide è alto 3.715 metri ed è la vetta più alta della Spagna. Il parco nazionale è Patrimonio dell'Umanità UNESCO e si visita in mezza giornata o in una giornata intera.",
      sections: [
        {
          h: "Cosa fare al Teide",
          p: [
            "La funivia ti porta vicino alla vetta. Per salire fino in cima serve un permesso gratuito del parco, che si esaurisce con settimane di anticipo.",
            "I Roques de García hanno un breve sentiero ad anello con i panorami più famosi del parco. Ci sono altri sentieri segnalati per tutti i livelli.",
            "Di notte il cielo è tra i più limpidi d'Europa. Le escursioni guidate di osservazione delle stelle mettono a disposizione i telescopi.",
          ],
          links: [
            { href: "/tenerife/teide/experiencias", label: "Escursioni al Teide" },
            { href: "/blog/subir-al-teide-en-moto-guia", label: "Salire al Teide in moto" },
          ],
        },
        {
          h: "Come salire",
          p: [
            "Ci arrivano quattro strade: la TF-21 da La Orotava e da Vilaflor, la TF-24 da La Esperanza e la TF-38 da Chío. Dal sud ci vuole circa un'ora.",
            "TITSA ha un autobus al giorno per il parco dal sud e uno da Puerto de la Cruz. Controlla gli orari prima, perché le corse sono poche.",
          ],
        },
        {
          h: "Consigli",
          p: [
            "Porta una giacca anche se sulla costa fa caldo. Lassù possono esserci 15 gradi in meno, e vento. Crema solare e acqua, sempre.",
            "Vai presto: meno auto, parcheggio più facile e luce più bella. La funivia si ferma con il vento forte, quindi controlla lo stato il giorno stesso.",
          ],
          links: [{ href: "/tenerife/la-orotava", label: "La Orotava, la porta nord del Teide" }],
        },
      ],
      faq: [
        { q: "Serve un permesso per salire sul Teide?", a: "Solo per l'ultimo tratto fino al cratere. Il permesso è gratuito e si richiede sul sito dei Parchi Nazionali." },
        { q: "Cosa fare al Teide in un giorno?", a: "Funivia al mattino, il sentiero dei Roques de García e poi la discesa da un'altra strada per vedere paesaggi diversi." },
        { q: "Si possono osservare le stelle al Teide?", a: "Sì. Ci sono escursioni notturne con guida e telescopio. Porta vestiti invernali." },
        { q: "Quanto ci vuole in auto da Costa Adeje al Teide?", a: "Circa un'ora passando per Vilaflor, sulla TF-51 e la TF-21." },
      ],
    },
    "puerto-de-la-cruz": {
      metaTitle: "Cosa fare a Puerto de la Cruz: Lago Martiánez e altro",
      metaDesc: "Cosa fare a Puerto de la Cruz: Lago Martiánez, Playa Jardín, centro storico, Loro Parque e cucina canaria. Idee per la pioggia, la sera e come arrivare.",
      lead: "Puerto de la Cruz è la meta classica del nord. Centro storico, piscine di acqua di mare e un paesaggio più fresco e verde rispetto al sud.",
      sections: [
        {
          h: "Cosa fare a Puerto de la Cruz",
          p: [
            "Il Lago Martiánez è un complesso di piscine di acqua di mare progettato da César Manrique. Playa Jardín è una spiaggia di sabbia nera circondata da giardini.",
            "Il centro storico ha strade di case canarie, Plaza del Charco e un piccolo porto di pescatori. Il Loro Parque si trova alla periferia.",
          ],
          links: [{ href: "/tenerife/puerto-de-la-cruz/experiencias", label: "Cosa fare a Puerto de la Cruz" }],
        },
        {
          h: "Dove mangiare",
          p: [
            "Qui c'è più cucina canaria che al sud: papas arrugadas, mojo, pesce e carne di capra. I guachinche della valle di La Orotava sono a 15 minuti.",
          ],
          links: [
            { href: "/tenerife/puerto-de-la-cruz/restaurantes", label: "Ristoranti a Puerto de la Cruz" },
            { href: "/blog/mejores-guachinches-tenerife-por-zonas", label: "Cos'è un guachinche?" },
          ],
        },
        {
          h: "Quando piove",
          p: [
            "Il nord ha più nuvole del sud. In una giornata grigia, una spa, un massaggio o una degustazione di vini nella valle sono un'ottima scelta.",
          ],
          links: [
            { href: "/tenerife/puerto-de-la-cruz/bienestar", label: "Spa e massaggi a Puerto de la Cruz" },
            { href: "/que-hacer-en-tenerife-cuando-llueve", label: "Cosa fare a Tenerife quando piove" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "L'aeroporto di Tenerife Nord è a circa 25 minuti sulla TF-5. Da Tenerife Sud ci vuole circa un'ora e un quarto. Gli autobus TITSA vanno spesso a Santa Cruz e La Orotava.",
          ],
          links: [
            { href: "/tenerife/la-orotava", label: "La Orotava" },
            { href: "/tenerife/garachico", label: "Garachico" },
          ],
        },
      ],
      faq: [
        { q: "Cosa fare a Puerto de la Cruz quando piove?", a: "Una spa o un massaggio, un museo, una degustazione di vini nella valle oppure il Loro Parque, che ha zone coperte." },
        { q: "Com'è Puerto de la Cruz di sera?", a: "Cena nel centro storico e un drink intorno a Plaza del Charco. L'atmosfera è rilassata più che scatenata." },
        { q: "Cosa vedere a Puerto de la Cruz in un giorno?", a: "Il Lago Martiánez, la passeggiata sul lungomare fino al porto, il centro storico e il tramonto a Playa Jardín." },
      ],
    },
    "la-orotava": {
      metaTitle: "Cosa fare a La Orotava: centro storico, guachinche e vino",
      metaDesc: "Cosa fare a La Orotava: Casa de los Balcones, centro storico, guachinche e cantine della valle. Come arrivare e come abbinare la visita al Teide.",
      lead: "La Orotava è una cittadina storica nel cuore della valle più verde di Tenerife. In paese balconi di legno e chiese, tutto intorno vigneti e guachinche.",
      sections: [
        {
          h: "Cosa vedere a La Orotava",
          p: [
            "Il centro storico si gira a piedi. La Casa de los Balcones è la tappa più famosa, con il suo cortile e i balconi in legno di pino intagliato.",
            "I Jardines Victoria si affacciano sulla valle e sul mare. Durante il Corpus Domini le strade si coprono di tappeti fatti di fiori e terra vulcanica.",
          ],
        },
        {
          h: "Guachinche e vino",
          p: [
            "La valle è piena di guachinche: case di viticoltori che vendono il proprio vino insieme a pochi piatti fatti in casa. Spezzatino di capra, costine con patate e pannocchia, formaggio alla griglia.",
            "Alcune cantine organizzano anche visite e degustazioni dei vini della denominazione Valle de La Orotava.",
          ],
          links: [
            { href: "/tenerife/la-orotava/restaurantes", label: "Ristoranti e guachinche a La Orotava" },
            { href: "/tenerife/la-orotava/bebidas", label: "Degustazioni di vino a La Orotava" },
            { href: "/blog/mejores-guachinches-tenerife-por-zonas", label: "Guida ai guachinche" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "È a 10 minuti da Puerto de la Cruz e a circa 25 dall'aeroporto di Tenerife Nord. Da qui parte la TF-21, la strada nord che sale al Teide.",
            "Parcheggiare nel centro storico è difficile. Meglio lasciare l'auto in periferia e salire a piedi.",
          ],
          links: [
            { href: "/tenerife/teide", label: "Parco Nazionale del Teide" },
            { href: "/tenerife/puerto-de-la-cruz", label: "Puerto de la Cruz" },
          ],
        },
      ],
      faq: [
        { q: "Cosa vedere a La Orotava in una mattinata?", a: "La Casa de los Balcones, la chiesa della Concepción, i Jardines Victoria e una passeggiata tra le vie del centro storico." },
        { q: "Cos'è un guachinche?", a: "Un locale dove il viticoltore vende il proprio vino accompagnato da cucina casalinga. Sono tipici del nord di Tenerife." },
        { q: "Si può abbinare La Orotava al Teide?", a: "Sì. La TF-21 sale da La Orotava al parco nazionale in circa 45 minuti." },
      ],
    },
    garachico: {
      metaTitle: "Cosa fare a Garachico: El Caletón e il centro storico",
      metaDesc: "Cosa fare a Garachico: piscine naturali di El Caletón, centro storico, Castillo de San Miguel e il drago di Icod vicino. Come arrivare e quando andare.",
      lead: "Garachico è stato il porto principale di Tenerife finché un'eruzione nel 1706 non lo ha sepolto sotto la lava. Oggi è un paese tranquillo con piscine naturali e un centro storico.",
      sections: [
        {
          h: "Cosa fare a Garachico",
          p: [
            "El Caletón è un insieme di piscine naturali formate dalla lava. Con il mare calmo fai il bagno tra le rocce vulcaniche. Con le mareggiate vengono chiuse, quindi controlla prima.",
            "Il centro storico ha piazze, conventi e il Castillo de San Miguel, sopravvissuto all'eruzione. Proprio davanti alla costa c'è il Roque de Garachico.",
          ],
        },
        {
          h: "Nei dintorni",
          p: [
            "Icod de los Vinos, con il suo Drago Milenario, è a 10 minuti. La strada che passa per El Tanque sale verso Masca e Los Gigantes.",
          ],
          links: [
            { href: "/tenerife/los-gigantes", label: "Los Gigantes" },
            { href: "/tenerife/puerto-de-la-cruz", label: "Puerto de la Cruz" },
            { href: "/categoria-producto/experiencias", label: "Tour ed escursioni a Tenerife" },
          ],
        },
        {
          h: "Mangiare e come arrivare",
          p: [
            "Ci sono ristoranti di pesce e di cucina canaria nel centro storico e sul lungomare.",
            "È a circa 30 minuti da Puerto de la Cruz passando per la TF-5 e la TF-42, e a circa 45 dall'aeroporto di Tenerife Nord. Gli autobus TITSA partono da Puerto de la Cruz e da Icod.",
          ],
          links: [{ href: "/tenerife/garachico/restaurantes", label: "Ristoranti a Garachico" }],
        },
      ],
      faq: [
        { q: "Si può fare il bagno a El Caletón tutto l'anno?", a: "Dipende dal mare. Con il mare mosso l'accesso viene chiuso. In estate di solito è più calmo." },
        { q: "Cosa vedere vicino a Garachico?", a: "Il Drago Milenario di Icod de los Vinos, Masca e, un po' più lontano, Puerto de la Cruz." },
        { q: "Vale la pena visitare Garachico in giornata?", a: "Sì. In mezza giornata vedi il centro storico e El Caletón. Aggiungi Icod per completare la giornata." },
      ],
    },
    "santa-cruz-de-tenerife": {
      metaTitle: "Cosa fare a Santa Cruz de Tenerife: mercato e spiaggia",
      metaDesc: "Cosa fare a Santa Cruz de Tenerife: mercato di Nuestra Señora de África, Las Teresitas, Auditorio, tapas e shopping. Idee gratis, con bambini e di sera.",
      lead: "Santa Cruz è il capoluogo dell'isola. Una città dove passeggiare, mangiare bene e fare shopping, con la spiaggia di Las Teresitas a dieci minuti.",
      sections: [
        {
          h: "Cosa fare a Santa Cruz",
          p: [
            "Il Mercado de Nuestra Señora de África è il posto giusto per scoprire i prodotti canari e bere qualcosa ai banchi. Il Parque García Sanabria è il grande parco del centro.",
            "L'Auditorio de Tenerife, sul lungomare, è l'edificio più fotografato della città. I negozi si concentrano nelle vie pedonali del centro.",
            "Las Teresitas, a San Andrés, è una spiaggia di sabbia dorata con acque calme, a circa 10 minuti in auto o in autobus.",
          ],
          links: [{ href: "/tenerife/santa-cruz-de-tenerife/experiencias", label: "Cosa fare a Santa Cruz" }],
        },
        {
          h: "Mangiare e uscire",
          p: [
            "Calle La Noria e le vie intorno al mercato hanno gastrobar e locali di tapas. È la città ideale per un giro di tapas o, nei giorni feriali, per il menù del giorno a pranzo.",
            "A febbraio arriva il Carnevale, uno dei più grandi del mondo. In quei giorni la città si riempie, quindi prenota in anticipo.",
          ],
          links: [
            { href: "/tenerife/santa-cruz-de-tenerife/restaurantes", label: "Ristoranti a Santa Cruz" },
            { href: "/tenerife/santa-cruz-de-tenerife/bebidas", label: "Bar e cocktail a Santa Cruz" },
          ],
        },
        {
          h: "Come arrivare e spostarsi",
          p: [
            "L'aeroporto di Tenerife Nord è a circa 15 minuti. Da Tenerife Sud ci vogliono circa 45 minuti sulla TF-1.",
            "Il tram collega Santa Cruz con La Laguna. La stazione degli autobus ha linee per tutta l'isola.",
          ],
          links: [
            { href: "/tenerife/la-laguna", label: "La Laguna" },
            { href: "/tenerife/anaga", label: "Anaga" },
          ],
        },
      ],
      faq: [
        { q: "Cosa fare gratis a Santa Cruz de Tenerife?", a: "Passeggiare per il centro e il Parque García Sanabria, vedere l'Auditorio da fuori e fare il bagno a Las Teresitas." },
        { q: "Cosa fare a Santa Cruz con i bambini?", a: "Las Teresitas, il Parque García Sanabria e il Museo della Natura e dell'Archeologia." },
        { q: "Come passare una giornata a Santa Cruz?", a: "Il mercato al mattino, il centro e l'Auditorio a mezzogiorno e un pomeriggio di spiaggia a Las Teresitas." },
      ],
    },
    "la-laguna": {
      metaTitle: "Cosa fare a La Laguna: centro UNESCO, tapas e vita notturna",
      metaDesc: "Cosa fare a San Cristóbal de La Laguna: centro storico Patrimonio UNESCO, tapas, caffè, movida studentesca e porta di Anaga. Come arrivare in tram.",
      lead: "La Laguna è Patrimonio dell'Umanità UNESCO dal 1999. Una città universitaria con vie pedonali, caffè e tanta vita la sera.",
      sections: [
        {
          h: "Cosa vedere a La Laguna",
          p: [
            "Il centro storico conserva la pianta originale della città. Puoi passeggiare senza auto lungo vie come Herradores, San Agustín e Obispo Rey Redondo.",
            "La cattedrale, la chiesa della Concepción e le case con cortile si vedono a piedi in un paio d'ore.",
          ],
          links: [{ href: "/tenerife/la-laguna/experiencias", label: "Cosa fare a La Laguna" }],
        },
        {
          h: "Tapas, caffè e serate",
          p: [
            "È la città migliore dell'isola per andare per tapas. Locali storici e posti nuovi convivono nelle stesse strade.",
            "Le pasticcerie e i caffè del centro sono i preferiti della gente del posto. La sera la zona dei bar vicino al centro storico si riempie di studenti, soprattutto il giovedì e nel fine settimana.",
          ],
          links: [
            { href: "/tenerife/la-laguna/restaurantes", label: "Ristoranti a La Laguna" },
            { href: "/tenerife/la-laguna/dulces", label: "Pasticcerie e caffè a La Laguna" },
            { href: "/tenerife/la-laguna/fiesta", label: "Uscire la sera a La Laguna" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "L'aeroporto di Tenerife Nord si trova nel comune stesso, a circa 10 minuti. Il tram arriva da Santa Cruz in circa 40 minuti.",
            "Porta una giacca: La Laguna si trova a più di 500 metri di altitudine e di solito è più fresca della costa.",
          ],
          links: [
            { href: "/tenerife/anaga", label: "Anaga" },
            { href: "/tenerife/santa-cruz-de-tenerife", label: "Santa Cruz de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "Cosa fare oggi a La Laguna?", a: "Passeggiare per il centro storico, mangiare tapas in un locale tradizionale e, se hai l'auto, salire ad Anaga nel pomeriggio." },
        { q: "Cosa fare a La Laguna con i bambini?", a: "Il Museo della Scienza e del Cosmo, il centro storico pedonale e una breve gita ad Anaga." },
        { q: "Come arrivo a La Laguna da Santa Cruz?", a: "In tram, oppure in circa 15 minuti in auto sulla TF-5." },
      ],
    },
    anaga: {
      metaTitle: "Cosa fare ad Anaga: sentieri, belvedere e Taganana",
      metaDesc: "Cosa fare ad Anaga: foresta di laurisilva, Cruz del Carmen, Taganana, Roque de las Bodegas e belvedere. Sentieri, come arrivare e consigli per la guida.",
      lead: "Anaga è un massiccio montuoso nel nord-est dell'isola, Riserva della Biosfera dal 2015. Foresta di laurisilva, piccoli borghi e spiagge di sabbia nera.",
      sections: [
        {
          h: "Cosa fare ad Anaga",
          p: [
            "Cruz del Carmen ha un centro visitatori, un belvedere e il Sendero de los Sentidos, un breve sentiero nel bosco adatto a tutti.",
            "Taganana è un paese sul versante nord, con case bianche e vigneti. Più in basso ci sono le spiagge di Roque de las Bodegas e Benijo, dove le onde sono forti.",
            "Il belvedere del Pico del Inglés offre la vista su entrambi i lati dell'isola quando non ci sono nuvole.",
          ],
          links: [{ href: "/tenerife/anaga/experiencias", label: "Sentieri e tour ad Anaga" }],
        },
        {
          h: "Mangiare ad Anaga",
          p: [
            "A Taganana e a Roque de las Bodegas ci sono trattorie semplici con pesce e piatti canari. Alcune chiudono nei giorni feriali, quindi informati prima di andare.",
          ],
        },
        {
          h: "Come arrivare e consigli",
          p: [
            "Si sale da La Laguna sulla TF-12. Cruz del Carmen è a circa 20 minuti. Gli autobus TITSA partono da La Laguna e da Santa Cruz, ma le corse sono poche.",
            "Le strade sono strette e piene di curve. Guida piano, porta qualcosa di caldo e aspettati la nebbia nel bosco.",
          ],
          links: [
            { href: "/tenerife/la-laguna", label: "La Laguna" },
            { href: "/tenerife/santa-cruz-de-tenerife", label: "Santa Cruz de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "Qual è il sentiero più facile di Anaga?", a: "Il Sendero de los Sentidos a Cruz del Carmen. È breve, segnalato e adatto ai bambini." },
        { q: "Si può visitare Anaga senza auto?", a: "Sì, con gli autobus TITSA da La Laguna o da Santa Cruz, ma le corse sono poche al giorno. Controlla gli orari." },
        { q: "Si può fare il bagno nelle spiagge di Anaga?", a: "Benijo e Roque de las Bodegas hanno onde forti. Fai il bagno solo con il mare calmo." },
      ],
    },
  },
  districts: {
    "costa-adeje/la-caleta": {
      h1: "Cosa fare a La Caleta (Costa Adeje)",
      metaTitle: "Cosa fare a La Caleta, Costa Adeje: calette e pesce fresco",
      metaDesc: "Cosa fare a La Caleta, Costa Adeje: antico villaggio di pescatori con ristoranti di pesce, calette, passeggiata fino a Playa del Duque e tramonti su La Gomera.",
      lead: "La Caleta è l'antico villaggio di pescatori all'estremità nord di Costa Adeje. Piccola, affacciata sul mare e famosa per le cene di pesce davanti a La Gomera.",
      sections: [
        {
          h: "Cosa fare a La Caleta",
          p: [
            "C'è una piccola caletta accanto al paese e un sentiero costiero verso nord che porta alla spiaggia di Diego Hernández, raggiungibile solo a piedi.",
            "Verso sud, il lungomare ti porta a Playa del Duque in circa 15 minuti a piedi.",
          ],
          links: [{ href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" }],
        },
        {
          h: "Mangiare a La Caleta",
          p: [
            "È la parte di Costa Adeje con più ristoranti di pesce e frutti di mare affacciati sull'acqua. Al tramonto le terrazze si riempiono, quindi prenota.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Offerte ristoranti a Costa Adeje" },
            { href: "/planes-en-pareja-tenerife", label: "Tenerife in coppia" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "È a circa 25 minuti dall'aeroporto di Tenerife Sud sulla TF-1. Gli autobus TITSA fermano nella parte alta del paese. Dal resto di Costa Adeje ci arrivi comodamente a piedi, percorrendo il lungomare.",
          ],
          links: [{ href: "/tenerife/costa-adeje", label: "Guida di Costa Adeje" }],
        },
      ],
      faq: [
        { q: "Cosa fare a La Caleta?", a: "Fare il bagno nella caletta, camminare lungo la costa e cenare a base di pesce in riva al mare al tramonto." },
        { q: "Si può andare a piedi da La Caleta a Playa del Duque?", a: "Sì, percorrendo il lungomare, in circa 15 minuti." },
        { q: "La Caleta è adatta alle coppie?", a: "Sì. È tranquilla e una cena sulle sue terrazze fronte mare è un classico per una serata romantica." },
      ],
    },
    "costa-adeje/playa-del-duque": {
      h1: "Cosa fare a Playa del Duque (Costa Adeje)",
      metaTitle: "Cosa fare a Playa del Duque: spiaggia, spa e ristoranti",
      metaDesc: "Cosa fare a Playa del Duque, Costa Adeje: spiaggia di sabbia dorata, lungomare, spa d'hotel, shopping e ristoranti con vista. Come arrivare e consigli.",
      lead: "Playa del Duque è la zona più curata di Costa Adeje. Sabbia dorata, grandi hotel, il lungomare e il centro commerciale Plaza del Duque.",
      sections: [
        {
          h: "Cosa fare a Playa del Duque",
          p: [
            "La spiaggia ha sabbia chiara, lettini e acqua calma quasi tutto l'anno. Il lungomare porta a nord fino a La Caleta e a sud fino a Fañabé.",
            "Molti hotel della zona aprono la loro spa anche agli ospiti esterni. È un'ottima idea per un pomeriggio nuvoloso.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/bienestar", label: "Spa a Costa Adeje" },
            { href: "/spa-tenerife", label: "Offerte spa a Tenerife" },
          ],
        },
        {
          h: "Mangiare e fare shopping",
          p: [
            "Sul lungomare e a Plaza del Duque ci sono ristoranti con terrazza e negozi. È la zona più cara del sud. Per mangiare spendendo meno, cammina verso Fañabé o Torviscas.",
          ],
          links: [{ href: "/tenerife/costa-adeje/restaurantes", label: "Ristoranti a Costa Adeje" }],
        },
        {
          h: "Come arrivare",
          p: [
            "È a circa 20 minuti dall'aeroporto di Tenerife Sud. Gli autobus TITSA fermano sulla strada principale e vicino alla spiaggia c'è un parcheggio pubblico che si riempie presto.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
          ],
        },
      ],
      faq: [
        { q: "Playa del Duque è adatta ai bambini?", a: "Sì. L'acqua di solito è calma e in spiaggia ci sono i servizi. Fañabé, lì accanto, è ancora più a misura di famiglia." },
        { q: "Dove parcheggiare a Playa del Duque?", a: "C'è un parcheggio pubblico vicino alla spiaggia e intorno alla zona commerciale. In alta stagione si riempie presto." },
        { q: "Cosa fare a Playa del Duque quando è nuvoloso?", a: "Un percorso spa, una passeggiata fino a La Caleta o shopping a Plaza del Duque." },
      ],
    },
    "costa-adeje/fanabe": {
      h1: "Cosa fare a Fañabé (Costa Adeje)",
      metaTitle: "Cosa fare a Fañabé, Costa Adeje: spiaggia e famiglie",
      metaDesc: "Cosa fare a Fañabé, Costa Adeje: lunga spiaggia di sabbia, lungomare, sport acquatici, Siam Park vicino e ristoranti per tutte le tasche.",
      lead: "Fañabé è la lunga spiaggia nel cuore di Costa Adeje. Sabbia, lungomare, hotel per famiglie e terrazze per tutte le tasche.",
      sections: [
        {
          h: "Cosa fare a Fañabé",
          p: [
            "La spiaggia è ampia, con lettini, bagnini in stagione e acqua riparata dai frangiflutti. È una delle spiagge più comode del sud con i bambini.",
            "In spiaggia di solito si possono noleggiare kayak, tavole da paddle surf e altre attività. Siam Park è a pochi minuti in auto.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Attività a Costa Adeje" },
            { href: "/planes-con-ninos-tenerife", label: "Tenerife con i bambini" },
          ],
        },
        {
          h: "Mangiare a Fañabé",
          p: [
            "Sul lungomare e nei centri commerciali alle sue spalle trovi di tutto: cucina canaria, ristoranti italiani, steakhouse e fast food. Un po' più economico di Playa del Duque.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Ristoranti a Costa Adeje" },
            { href: "/tenerife/costa-adeje/dulces", label: "Gelati e dolci a Costa Adeje" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "È a circa 20 minuti dall'aeroporto di Tenerife Sud. Gli autobus TITSA fermano sulla strada principale. Dal lungomare arrivi a piedi a Playa del Duque oppure a Torviscas e Puerto Colón.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio" },
          ],
        },
      ],
      faq: [
        { q: "Fañabé è una buona spiaggia per i bambini?", a: "Sì. È di sabbia, riparata e con i bagnini in stagione." },
        { q: "Cosa c'è vicino a Fañabé?", a: "Playa del Duque a nord, Torviscas e Puerto Colón a sud, e Siam Park a pochi minuti in auto." },
        { q: "Si possono fare sport acquatici a Fañabé?", a: "Sì, in spiaggia di solito si noleggiano kayak e tavole da paddle surf. Da Puerto Colón partono barche e moto d'acqua." },
      ],
    },
    "costa-adeje/san-eugenio": {
      h1: "Cosa fare a San Eugenio (Costa Adeje)",
      metaTitle: "Cosa fare a San Eugenio, Costa Adeje: Aqualand e barche",
      metaDesc: "Cosa fare a San Eugenio, Costa Adeje: Aqualand, gite in barca da Puerto Colón, tour in moto da San Eugenio Alto, spiagge vicine e dove mangiare.",
      lead: "San Eugenio si trova tra Torviscas e Playa de las Américas. San Eugenio Bajo è vicino al mare e a Puerto Colón; San Eugenio Alto sale verso l'interno, fino all'Aqualand.",
      sections: [
        {
          h: "Cosa fare a San Eugenio",
          p: [
            "L'Aqualand Costa Adeje, il parco acquatico, si trova a San Eugenio Alto. Puerto Colón, a pochi minuti a piedi, è il punto di partenza delle barche per l'avvistamento di cetacei, dei catamarani e delle moto d'acqua.",
            "Da San Eugenio Alto partono anche i tour in moto verso il Teide e la costa. Teide Moto Experience, partner di Vengapass, ha la sua base qui.",
          ],
          links: [
            { href: "/vendors/teide-moto-experience", label: "Teide Moto Experience" },
            { href: "/tenerife/costa-adeje/experiencias", label: "Attività a Costa Adeje" },
          ],
        },
        {
          h: "Spiagge e cibo",
          p: [
            "Le spiagge più vicine sono Torviscas e Playa de El Bobo. Intorno a Puerto Colón ci sono ristoranti, bar e terrazze animati fino a tardi.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Ristoranti a Costa Adeje" },
            { href: "/tenerife/costa-adeje/bebidas", label: "Bar a Costa Adeje" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "È a circa 20 minuti dall'aeroporto di Tenerife Sud sulla TF-1. San Eugenio Alto è molto in pendenza: se sali a piedi dalla spiaggia, preparati a una bella salita.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
          ],
        },
      ],
      faq: [
        { q: "Dove si trova l'Aqualand a Costa Adeje?", a: "A San Eugenio Alto, a pochi minuti in auto dalle spiagge di Costa Adeje." },
        { q: "Da dove partono le gite in barca a Costa Adeje?", a: "Da Puerto Colón, accanto a San Eugenio Bajo." },
        { q: "Com'è San Eugenio di sera?", a: "Cena e drink intorno a Puerto Colón. Las Verónicas, a Playa de las Américas, è a pochi minuti." },
      ],
    },
  },
};
