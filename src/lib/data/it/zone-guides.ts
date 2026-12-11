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
      metaDesc: "Cosa fare a Los Cristianos: spiaggia di Las Vistas, traghetto per La Gomera, barche, immersioni, Montaña de Guaza e pesce fresco. Come arrivare e consigli.",
      lead: "Los Cristianos era un villaggio di pescatori del comune di Arona, e il porto lo ricorda ancora. Oggi ha due spiagge di sabbia, un lungomare vivace da un capo all’altro e il traghetto per La Gomera.",
      sections: [
        {
          h: "Le spiagge di Los Cristianos",
          p: [
            "La spiaggia di Las Vistas è ampia, con sabbia chiara e acqua calma grazie ai frangiflutti. Ha bagnini e accessi attrezzati: ottima con i bambini o per chi ha mobilità ridotta.",
            "La spiaggia del paese, accanto al porto, è più piccola e frequentata dalla gente del posto. Dalla sabbia vedi entrare e uscire barche e traghetto.",
            "A est del porto la costa diventa rocciosa e comincia il sentiero verso la Montaña de Guaza.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Le spiagge più belle di Tenerife" },
            { href: "/planes-con-ninos-tenerife", label: "Tenerife con i bambini" },
          ],
        },
        {
          h: "Barche, immersioni e La Gomera",
          p: [
            "Dal porto partono le barche per vedere globicefali e delfini, che vivono tutto l’anno nel canale tra Tenerife e La Gomera. Il mare di solito è più calmo al mattino.",
            "Ci sono centri diving per battesimi e immersioni. L’acqua è limpida e sulla costa sud non è raro incontrare tartarughe.",
            "Da qui parte anche il traghetto per San Sebastián de La Gomera. La traversata è breve e l’isola si visita bene in giornata. In alta stagione compra il biglietto in anticipo e controlla gli orari.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/experiencias", label: "Attività a Los Cristianos" },
            { href: "/categoria-producto/experiencias", label: "Esperienze a Tenerife" },
          ],
        },
        {
          h: "Montaña de Guaza e passeggiate",
          p: [
            "La Montaña de Guaza è un monumento naturale protetto che domina il paese. Un sentiero sale dall’estremità est di Los Cristianos fino all’altopiano, con vista su tutta la costa sud e su La Gomera. È ripido e senza ombra: parti presto e porta acqua.",
            "Se preferisci il piano, il lungomare prosegue verso ovest fino a Playa de las Américas e Costa Adeje. Sono diversi chilometri sul mare, con terrazze lungo la strada.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Sentieri di Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Cosa fare gratis a Tenerife" },
          ],
        },
        {
          h: "Ristoranti a Los Cristianos",
          p: [
            "Qui si mangia soprattutto pesce e frutti di mare vicino al porto. Nelle vie dietro il lungomare ci sono bar di tapas, pizzerie e cucina internazionale a prezzi più contenuti.",
            "Il pomeriggio, il lungomare del porto è il posto giusto per un caffè guardando arrivare il traghetto. E dopo pranzo, un gelato sul lungomare è quasi d’obbligo.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/restaurantes", label: "Offerte ristoranti a Los Cristianos" },
            { href: "/tenerife/los-cristianos/dulces", label: "Gelati e dolci a Los Cristianos" },
            { href: "/donde-comer-en-tenerife", label: "Dove mangiare a Tenerife" },
          ],
        },
        {
          h: "Los Cristianos con i bambini",
          p: [
            "La spiaggia di Las Vistas è tra le più comode del sud con i bambini: sabbia, acqua calma e tutto a portata di mano. Una breve uscita in barca per vedere i delfini piace a tutte le età.",
            "Il Siam Park è a una decina di minuti in auto. Il lungomare, piano e senza auto, va bene per passeggini e biciclette dei più piccoli.",
          ],
          links: [{ href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Cosa fare a Tenerife con i bambini" }],
        },
        {
          h: "Come arrivare e muoversi",
          p: [
            "Dall’aeroporto Tenerife Sud ci vogliono circa 15 minuti sulla TF-1. Dalla stazione degli autobus TITSA partono linee per Santa Cruz, Costa Adeje e Los Gigantes.",
            "Il centro si gira a piedi. Parcheggiare vicino al porto è complicato, soprattutto all’ora dei traghetti: meglio lasciare l’auto più in alto e scendere a piedi.",
            "Molte persone vivono qui tutto l’anno, quindi il paese non si spegne fuori stagione.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Cosa fare a Los Cristianos con i bambini?", a: "La spiaggia di Las Vistas, un’uscita in barca per vedere i delfini e un gelato sul lungomare. Il Siam Park è a 10 minuti in auto." },
        { q: "Si può visitare La Gomera in giornata da Los Cristianos?", a: "Sì. Il traghetto parte dal porto di Los Cristianos e arriva a San Sebastián de La Gomera. Controlla gli orari prima di partire." },
        { q: "Cosa fare a Los Cristianos la sera?", a: "Cenare sul lungomare e bere qualcosa in terrazza. Per la vita notturna, Las Verónicas a Playa de las Américas è a pochi minuti a piedi." },
        { q: "Come si sale sulla Montaña de Guaza?", a: "Il sentiero parte dall’estremità est di Los Cristianos. È ripido e senza ombra: vai presto, con scarpe adatte e acqua. Dall’alto si vede tutta la costa sud." },
      ],
    },
    "playa-de-las-americas": {
      metaTitle: "Cosa fare a Playa de las Américas: vita notturna e cibo",
      metaDesc: "Cosa fare a Playa de las Américas: Playa de Troya, El Camisón, surf, Las Verónicas, vita notturna e ristoranti. Come arrivare e consigli per la sera.",
      lead: "Playa de las Américas è la zona più animata del sud, divisa tra i comuni di Arona e Adeje. Di giorno spiaggia e surf; di sera terrazze, cocktail bar e discoteche a pochi passi dal mare.",
      sections: [
        {
          h: "Le spiagge di Las Américas",
          p: [
            "Playa de Troya, sul lato di Adeje, ha sabbia, lettini e acqua riparata. È la più comoda per fare il bagno, e anche la più affollata.",
            "Playa del Camisón, sul lato di Arona, è più tranquilla e si collega a Los Cristianos tramite il lungomare. In mezzo ci sono tratti di roccia e piccole spiagge di sabbia scura.",
            "Il lungomare percorre tutta la costa. Puoi andare a piedi da Los Cristianos a Costa Adeje senza mai passare sulla strada, con terrazze e punti per il bagno lungo il percorso.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Le spiagge più belle di Tenerife" },
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
          ],
        },
        {
          h: "Surf a Playa de las Américas",
          p: [
            "È una delle zone di surf più note dell’isola. La Izquierda ed El Conquistador sono onde su fondale di roccia, più adatte a chi ha esperienza.",
            "Per iniziare ci sono scuole che scelgono il picco più facile del giorno e forniscono tavola e muta. Le onde dipendono dalla mareggiata e cambiano molto da un giorno all’altro.",
            "Se entri dalle rocce, usa i calzari. E rispetta le precedenze in acqua: i locali ci tengono.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/experiencias", label: "Attività a Las Américas" },
            { href: "/categoria-producto/experiencias", label: "Esperienze a Tenerife" },
          ],
        },
        {
          h: "Di giorno",
          p: [
            "Il Siam Park è proprio accanto, al confine con Costa Adeje. Le barche per l’avvistamento dei cetacei partono da Los Cristianos e da Puerto Colón, a pochi minuti in auto o a piedi lungo il mare.",
            "Il Teide è a circa un’ora di strada. Se la giornata è grigia o ventosa, una spa o un pranzo lungo sono un buon piano B.",
          ],
          links: [
            { href: "/tenerife/teide", label: "Parco nazionale del Teide" },
            { href: "/que-hacer-en-tenerife-cuando-llueve", label: "Cosa fare a Tenerife quando piove" },
          ],
        },
        {
          h: "Vita notturna",
          p: [
            "Las Verónicas riunisce discoteche e bar davanti alla spiaggia. La Golden Mile, la zona commerciale parallela al lungomare, ha negozi di giorno e terrazze con musica dal vivo la sera.",
            "La notte comincia tardi: molti locali non si riempiono prima dell’una. Di solito si cena sul lungomare, si beve qualcosa in un cocktail bar o su una terrazza panoramica e poi si prosegue.",
            "Per tornare, meglio il taxi o una passeggiata sul lungomare. Ci sono posteggi dei taxi vicino alle zone della movida.",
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
            "La cucina è soprattutto internazionale e pensata per i turisti: steakhouse, italiani, cucina asiatica e colazioni a ogni ora nei centri commerciali del lungomare.",
            "Per mangiare più canario, allontanati di un paio di strade dal lungomare o vai a Los Cristianos, dove c’è più pesce vicino al porto.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/restaurantes", label: "Offerte ristoranti a Las Américas" },
            { href: "/donde-comer-en-tenerife", label: "Dove mangiare a Tenerife" },
          ],
        },
        {
          h: "Come arrivare e muoversi",
          p: [
            "Dall’aeroporto Tenerife Sud ci vogliono circa 20 minuti sulla TF-1. Gli autobus TITSA fermano sul viale principale e collegano Santa Cruz e il resto del sud.",
            "In zona quasi tutto si fa a piedi. L’auto complica più che aiutare: parcheggiare vicino al lungomare è difficile, soprattutto la sera.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Dove si esce la sera a Playa de las Américas?", a: "Il cuore della movida è Las Verónicas, con discoteche e bar. Prima, cena in una terrazza sul lungomare e un cocktail." },
        { q: "Cosa fare a Playa de las Américas quando piove?", a: "Al sud piove poco, ma se succede una spa o un’esperienza gastronomica sono ottime scelte. Guarda le nostre idee per i giorni di pioggia." },
        { q: "Si può fare surf a Playa de las Américas?", a: "Sì. È una delle zone di surf più conosciute dell’isola, con onde di reef per chi ha esperienza e scuole per principianti." },
        { q: "Playa de las Américas va bene per le famiglie?", a: "Di giorno sì: Playa de Troya e il lungomare sono comodi con i bambini e il Siam Park è accanto. Per notti tranquille, scegli un alloggio lontano da Las Verónicas." },
        { q: "Si può andare a piedi da Las Américas a Los Cristianos?", a: "Sì. Il lungomare collega le due zone lungo la costa, passando per Playa del Camisón. Una passeggiata piana e piacevole." },
      ],
    },
    "los-gigantes": {
      metaTitle: "Cosa fare a Los Gigantes: scogliere e avvistamento cetacei",
      metaDesc: "Cosa fare a Los Gigantes: barche sotto le scogliere, delfini e globicefali, Playa de la Arena, tramonti e Masca. Consigli pratici e come arrivare.",
      lead: "Los Gigantes è un piccolo paese del comune di Santiago del Teide, sotto scogliere che cadono a picco nel mare. È uno dei posti migliori d’Europa per vedere i cetacei e uno dei più bei punti del sud per il tramonto.",
      sections: [
        {
          h: "Barche e avvistamento cetacei",
          p: [
            "La cosa più popolare è uscire in barca dal porto turistico. Vedi le scogliere dal basso e, quasi sempre, globicefali tropicali e tursiopi, che vivono tutto l’anno nel canale tra Tenerife e La Gomera.",
            "Ci sono uscite brevi di un paio d’ore e altre più lunghe con sosta per il bagno in una caletta sotto le scogliere. Alcune arrivano fino alla foce del barranco di Masca. Il mare di solito è più calmo al mattino.",
            "Scegli operatori con il marchio di avvistamento responsabile: mantengono le distanze e non inseguono gli animali.",
          ],
          links: [
            { href: "/tenerife/los-gigantes/experiencias", label: "Gite in barca e attività a Los Gigantes" },
            { href: "/categoria-producto/experiencias", label: "Esperienze a Tenerife" },
          ],
        },
        {
          h: "Spiagge e piscine",
          p: [
            "La Playa de la Arena, a Puerto Santiago, è di sabbia nera vulcanica e di solito ha la bandiera blu. Ha servizi e un lungomare con terrazze.",
            "Accanto al porto di Los Gigantes c’è la piccola spiaggia di Los Guíos, sabbia nera ai piedi della scogliera. A volte viene chiusa per rischio di frane: rispetta i cartelli.",
            "Vicino al porto ci sono anche piscine di acqua di mare, utili quando c’è onda. Con il mare mosso, meglio non fare il bagno sulla costa rocciosa.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Le spiagge più belle di Tenerife" },
            { href: "/tenerife/top-10/piscinas-naturales-de-tenerife", label: "Piscine naturali di Tenerife" },
          ],
        },
        {
          h: "Belvedere e tramonto",
          p: [
            "Il mirador de Archipenque, sopra il paese, offre la vista classica sulle scogliere e sul porto. Vacci di pomeriggio, quando il sole illumina la parete.",
            "La costa guarda a ovest, quindi il sole tramonta sul mare con La Gomera di fronte. Le terrazze del porto e il lungomare di Playa de la Arena sono ottimi punti per vederlo.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-atardeceres-de-tenerife", label: "I tramonti più belli di Tenerife" },
            { href: "/tenerife/top-10/miradores-de-tenerife", label: "Belvedere di Tenerife" },
          ],
        },
        {
          h: "Masca e dintorni",
          p: [
            "Masca, il borgo nel barranco, è a circa mezz’ora su una strada di montagna stretta e piena di curve. Vale la pena, ma guida con calma e senza fretta di sorpassare.",
            "Il sentiero del barranco di Masca scende fino al mare e l’accesso è regolato, con prenotazione e regole che cambiano. Prima di andare, verifica sul sito ufficiale del Cabildo se è aperto e come prenotare.",
            "Garachico e il nord sono a circa 40 minuti passando per Santiago del Teide.",
          ],
          links: [
            { href: "/tenerife/garachico", label: "Garachico" },
            { href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Sentieri di Tenerife" },
          ],
        },
        {
          h: "Dove mangiare",
          p: [
            "Intorno al porto ci sono ristoranti di pesce e terrazze per il tramonto. È una zona molto più tranquilla del resto del sud, con tanti visitatori abituali che si fermano per settimane.",
            "A Puerto Santiago e vicino a Playa de la Arena c’è più scelta, dalla cucina canaria a quella internazionale.",
          ],
          links: [{ href: "/tenerife/los-gigantes/restaurantes", label: "Ristoranti a Los Gigantes" }],
        },
        {
          h: "Come arrivare",
          p: [
            "È a circa 30 minuti in auto da Costa Adeje e a circa 40 dall’aeroporto Tenerife Sud. Gli autobus TITSA partono da Los Cristianos e da Playa de las Américas.",
            "Il parcheggio del porto si riempie all’ora di partenza delle barche. Arriva con margine, oppure parcheggia più in alto e scendi a piedi.",
          ],
          links: [
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
            { href: "/tenerife/top-10/que-ver-en-el-sur-de-tenerife", label: "Cosa vedere nel sud di Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "Quando si vedono i delfini a Los Gigantes?", a: "Tutto l’anno. Globicefali e tursiopi vivono in questa zona. Il mare di solito è più calmo al mattino." },
        { q: "Come scegliere la barca per l’avvistamento?", a: "Cerca operatori con il marchio di avvistamento responsabile, che rispettano distanze e tempi con gli animali." },
        { q: "Cosa fare a Los Gigantes con i bambini?", a: "Una breve uscita in barca, la Playa de la Arena e le piscine di acqua di mare vicino al porto." },
        { q: "Si può andare a Masca da Los Gigantes?", a: "Sì, in auto su strada di montagna, in circa mezz’ora. Per scendere il barranco a piedi, controlla prima regole di accesso e prenotazione sul sito del Cabildo." },
        { q: "Dove vedere il tramonto a Los Gigantes?", a: "Dalle terrazze del porto, dal lungomare di Playa de la Arena o dal mirador de Archipenque. Il sole tramonta sul mare, con La Gomera di fronte." },
      ],
    },
    "el-medano": {
      metaTitle: "Cosa fare a El Médano: kitesurf, spiagge e Montaña Roja",
      metaDesc: "Cosa fare a El Médano: kitesurf e windsurf, Montaña Roja, spiaggia di La Tejita, Montaña Pelada e terrazze rilassate. A 10 minuti dall’aeroporto Sud.",
      lead: "El Médano è un paese di mare del comune di Granadilla de Abona, dove il vento soffia quasi tutto l’anno. Pubblico giovane, tanti sport d’acqua, due colline vulcaniche da salire e meno grandi hotel che nel resto del sud.",
      sections: [
        {
          h: "Kitesurf e windsurf",
          p: [
            "È uno dei migliori spot d’Europa per kitesurf e windsurf. L’aliseo soffia da nord-est per gran parte dell’anno e di solito rinforza verso mezzogiorno e nel pomeriggio.",
            "Ci sono scuole per chi parte da zero e noleggio dell’attrezzatura. I windsurfisti escono di solito da El Cabezo, a ovest del paese. Il kite si concentra sulla lunga spiaggia verso la Montaña Roja.",
            "Se è la prima volta, entra sempre con una scuola. Il vento può essere rafficato e spingere al largo, e gli istruttori sanno quale zona usare ogni giorno.",
          ],
          links: [
            { href: "/tenerife/el-medano/experiencias", label: "Attività a El Médano" },
            { href: "/categoria-producto/experiencias", label: "Esperienze a Tenerife" },
          ],
        },
        {
          h: "Le spiagge di El Médano",
          p: [
            "La spiaggia principale, di sabbia dorata, corre lungo tutto il paese. Dietro c’è la passerella di legno di Leocadio Machado, che porta a piedi fino ai piedi della Montaña Roja.",
            "Dall’altro lato della montagna c’è La Tejita: lunga, aperta e senza edifici sul mare. Con poco vento è una delle spiagge più belle del sud. Con vento forte, la sabbia vola.",
            "A ovest del paese la costa diventa rocciosa verso El Cabezo, più adatta a guardare i surfisti che a fare il bagno.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Le spiagge più belle di Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Cosa fare gratis a Tenerife" },
          ],
        },
        {
          h: "Escursioni: Montaña Roja e Montaña Pelada",
          p: [
            "La Montaña Roja è una riserva naturale. Un sentiero breve e segnato sale in cima, con vista su La Tejita, sul paese e, nelle giornate limpide, sul Teide. Non c’è ombra: porta acqua e cappello ed evita le ore centrali.",
            "Verso est, la Montaña Pelada è un cono vulcanico sul mare con un sentiero che arriva al cratere. È meno conosciuta e più tranquilla. In entrambe le escursioni resta sul sentiero: sono aree protette.",
          ],
          links: [{ href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Sentieri di Tenerife" }],
        },
        {
          h: "Mangiare e bere",
          p: [
            "La piazza vicino alla spiaggia è il cuore del paese: terrazze, caffè e cucina semplice. L’atmosfera è informale, con tanta gente del posto, surfisti e stranieri che vivono qui parte dell’anno.",
            "Per il pesce, molti vanno a Los Abrigos, un piccolo borgo di pescatori a pochi minuti d’auto verso ovest, con ristoranti sul molo.",
            "Nel tardo pomeriggio il lungomare si anima. Un caffè o una birra davanti al mare è il programma più tipico di El Médano.",
          ],
          links: [
            { href: "/tenerife/el-medano/restaurantes", label: "Ristoranti a El Médano" },
            { href: "/tenerife/el-medano/bebidas", label: "Bar a El Médano" },
          ],
        },
        {
          h: "Come arrivare e consigli",
          p: [
            "È a circa 10 minuti dall’aeroporto Tenerife Sud e a 25 da Los Cristianos sulla TF-1. Gli aerei passano vicino e fanno parte del paesaggio. Gli autobus TITSA collegano il paese con Santa Cruz e il sud.",
            "Parcheggiare in centro è difficile nel fine settimana, quando arriva gente da tutta l’isola. Arriva presto o lascia l’auto in periferia e cammina.",
            "Il vento soffia soprattutto il pomeriggio: per una giornata di mare tranquilla, vai al mattino. Porta qualcosa di caldo, perché con il vento si sente il fresco. E metti la crema: la brezza nasconde la forza del sole.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/top-10/que-ver-en-el-sur-de-tenerife", label: "Cosa vedere nel sud di Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "Cosa fare a El Médano se non fai kitesurf?", a: "Salire sulla Montaña Roja o sulla Montaña Pelada, fare il bagno a La Tejita, passeggiare sulla passerella Leocadio Machado e passare il pomeriggio nelle terrazze della piazza." },
        { q: "A El Médano c’è molto vento?", a: "Sì, quasi tutto l’anno e soprattutto il pomeriggio. Per questo kitesurfisti e windsurfisti lo adorano." },
        { q: "Si può imparare il kitesurf a El Médano senza esperienza?", a: "Sì. Le scuole organizzano corsi da zero con attrezzatura inclusa. Si comincia a terra con l’aquilone e si passa in acqua poco alla volta, sempre con l’istruttore." },
        { q: "El Médano va bene con i bambini?", a: "Sì, soprattutto nei giorni con poco vento e al mattino. La spiaggia principale è di sabbia e la passerella è in piano. Con vento forte, la sabbia dà fastidio." },
        { q: "Come arrivare a El Médano?", a: "In auto, circa 10 minuti dall’aeroporto Tenerife Sud sulla TF-1. Ci sono anche autobus TITSA da Santa Cruz e dal sud." },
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
      metaDesc: "Cosa fare a La Caleta, Costa Adeje: villaggio di pescatori con ristoranti di pesce, calette, passeggiata fino a Playa del Duque e tramonti su La Gomera.",
      lead: "La Caleta è l’antico villaggio di pescatori all’estremo nord di Costa Adeje. Piccolo, sul mare, e famoso per le cene di pesce con vista su La Gomera. È l’angolo più tranquillo della costa, senza grandi viali tra le case e l’acqua.",
      sections: [
        {
          h: "Cosa fare a La Caleta",
          p: [
            "Accanto al paese c’è una piccola caletta di ciottoli e sabbia scura, con qualche barca tirata in secca. L’acqua è di solito calma e basta una maschera per vedere i pesci tra gli scogli.",
            "Verso sud, il lungomare porta a Playa del Duque in circa 15 minuti a piedi. È il tratto più bello per una passeggiata nel tardo pomeriggio, con il sole che scende dietro La Gomera.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje/experiencias", label: "Attività a Costa Adeje" },
          ],
        },
        {
          h: "Il sentiero per Diego Hernández",
          p: [
            "A nord del paese parte un sentiero sterrato che segue la costa fino alla spiaggia di Diego Hernández. Non c’è strada: ci si arriva solo a piedi.",
            "La spiaggia ha sabbia chiara e acqua limpida, ma niente chiosco, lettini o ombra. Porta acqua, cappello e scarpe chiuse, perché il sentiero ha pietre smosse e qualche saliscendi. D’estate evita le ore centrali.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Le spiagge più belle di Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Cosa fare gratis a Tenerife" },
          ],
        },
        {
          h: "Mangiare a La Caleta",
          p: [
            "È la zona di Costa Adeje con più ristoranti di pesce e frutti di mare sull’acqua. Di solito si ordina il pescato del giorno, papas arrugadas con mojo e un po’ di frutti di mare da dividere.",
            "Al tramonto le terrazze si riempiono, quindi prenota e chiedi un tavolo in prima fila. A pranzo c’è più posto e l’atmosfera è più rilassata.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Ristoranti a Costa Adeje" },
            { href: "/cena-romantica-tenerife", label: "Cena romantica a Tenerife" },
            { href: "/planes-en-pareja-tenerife", label: "Idee per coppie" },
          ],
        },
        {
          h: "Tramonti e feste",
          p: [
            "La Caleta guarda a ovest, con La Gomera proprio di fronte. È uno dei posti migliori del sud per vedere il tramonto senza lasciare il lungomare.",
            "A gennaio il paese festeggia il patrono, San Sebastián, presso la piccola cappella omonima. È una festa popolare con una romería in cui gli animali vengono portati fino al mare.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-atardeceres-de-tenerife", label: "I tramonti più belli di Tenerife" },
            { href: "/tenerife/top-10/fiestas-de-tenerife", label: "Feste di Tenerife" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "Si trova a circa 25 minuti dall’aeroporto di Tenerife Sud lungo la TF-1. Gli autobus TITSA fermano nella parte alta del paese. Dal resto di Costa Adeje ci si arriva facilmente a piedi lungo il lungomare.",
            "In auto, i parcheggi in paese sono pochi e si esauriscono a pranzo e al tramonto. Se puoi, vieni a piedi o in taxi.",
          ],
          links: [{ href: "/tenerife/costa-adeje", label: "Tutta Costa Adeje" }],
        },
      ],
      faq: [
        { q: "Cosa fare a La Caleta?", a: "Fare il bagno nella caletta, camminare fino alla spiaggia di Diego Hernández e cenare a base di pesce sul mare al tramonto." },
        { q: "Si può andare a piedi da La Caleta a Playa del Duque?", a: "Sì, lungo il lungomare, in circa 15 minuti." },
        { q: "Come si arriva alla spiaggia di Diego Hernández?", a: "Solo a piedi, con un sentiero costiero che parte dal lato nord di La Caleta. Non ci sono servizi: porta acqua e protezione dal sole." },
        { q: "La Caleta è adatta alle coppie?", a: "Sì. È tranquilla e una cena sul mare è un classico per una serata a due." },
      ],
    },
    "costa-adeje/playa-del-duque": {
      h1: "Cosa fare a Playa del Duque (Costa Adeje)",
      metaTitle: "Cosa fare a Playa del Duque: spiaggia, spa e ristoranti",
      metaDesc: "Cosa fare a Playa del Duque, Costa Adeje: spiaggia di sabbia dorata, lungomare, spa d'hotel, shopping e ristoranti con vista. Come arrivare e consigli.",
      lead: "Playa del Duque è la zona più curata di Costa Adeje. Sabbia dorata, grandi hotel, il lungomare e il centro commerciale Plaza del Duque. Il posto giusto per una giornata di mare comoda e una cena con vista.",
      sections: [
        {
          h: "La spiaggia",
          p: [
            "La spiaggia ha sabbia chiara, lettini e ombrelloni a noleggio, docce e acqua calma quasi tutto l’anno. In stagione c’è il servizio di salvataggio.",
            "È una spiaggia di medie dimensioni: ad agosto e a Pasqua si riempie presto. Per la prima fila, arriva di mattina presto.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Le spiagge più belle di Tenerife" },
          ],
        },
        {
          h: "Il lungomare",
          p: [
            "Il lungomare collega La Caleta a nord con Fañabé e Torviscas a sud. È pianeggiante, ben tenuto e quasi ovunque percorribile con passeggino o sedia a rotelle.",
            "Fino a La Caleta ci vogliono circa 15 minuti. Verso sud, in una buona mezz’ora arrivi nella zona di Puerto Colón, da dove partono le barche.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
            { href: "/tenerife/costa-adeje/experiencias", label: "Attività a Costa Adeje" },
          ],
        },
        {
          h: "Spa e relax",
          p: [
            "Molti hotel della zona aprono la spa anche agli esterni, con percorso acque, sauna e massaggi. È un buon piano per un pomeriggio nuvoloso o per l’ultimo giorno di vacanza.",
            "Prenota in anticipo, soprattutto nel fine settimana, e chiedi se telo e accappatoio sono inclusi.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/bienestar", label: "Spa a Costa Adeje" },
            { href: "/spa-tenerife", label: "Spa a Tenerife" },
          ],
        },
        {
          h: "Mangiare e fare shopping",
          p: [
            "Sul lungomare e al Plaza del Duque ci sono ristoranti con terrazza, caffè e negozi di moda. È la zona più cara del sud.",
            "Per spendere meno, cammina verso Fañabé o Torviscas. Per il pesce sull’acqua, La Caleta è a una passeggiata. Al tramonto le terrazze rivolte verso La Gomera sono le più richieste.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Ristoranti a Costa Adeje" },
            { href: "/cena-romantica-tenerife", label: "Cena romantica a Tenerife" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "Si trova a circa 20 minuti dall’aeroporto di Tenerife Sud lungo la TF-1. Gli autobus TITSA fermano sul viale principale e vicino alla spiaggia c’è un parcheggio pubblico che si riempie presto.",
            "Se alloggi a Fañabé o a Torviscas, la cosa più comoda è arrivare a piedi lungo il lungomare.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/costa-adeje", label: "Tutta Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Playa del Duque è adatta ai bambini?", a: "Sì. L’acqua di solito è calma e la spiaggia ha i servizi. Fañabé, accanto, è ancora più adatta alle famiglie." },
        { q: "Dove parcheggiare a Playa del Duque?", a: "C’è un parcheggio pubblico vicino alla spiaggia e nella zona commerciale. In alta stagione si riempie presto." },
        { q: "Cosa fare a Playa del Duque se è nuvoloso?", a: "Un percorso spa, una passeggiata fino a La Caleta o shopping al Plaza del Duque." },
        { q: "Quali spiagge ci sono vicino a Playa del Duque?", a: "A nord la caletta di La Caleta e, più avanti a piedi, la spiaggia di Diego Hernández. A sud Fañabé e Torviscas, tutte collegate dal lungomare." },
        { q: "Playa del Duque è cara?", a: "È la zona più cara del sud per mangiare e dormire. Spiaggia e lungomare sono gratis, e a pochi minuti a piedi, a Fañabé e Torviscas, ci sono opzioni più economiche." },
      ],
    },
    "costa-adeje/fanabe": {
      h1: "Cosa fare a Fañabé (Costa Adeje)",
      metaTitle: "Cosa fare a Fañabé, Costa Adeje: spiaggia e famiglie",
      metaDesc: "Cosa fare a Fañabé, Costa Adeje: lunga spiaggia di sabbia, lungomare, sport acquatici, Siam Park vicino e ristoranti per tutte le tasche.",
      lead: "Fañabé è la lunga spiaggia al centro di Costa Adeje. Sabbia, lungomare, hotel per famiglie e terrazze per tutte le tasche. Si trova tra Playa del Duque e Torviscas, e quasi tutto si raggiunge a piedi.",
      sections: [
        {
          h: "La spiaggia di Fañabé",
          p: [
            "La spiaggia è ampia, con lettini, docce, bagnini in stagione e acqua riparata dai frangiflutti. È una delle spiagge più comode del sud con i bambini.",
            "I frangiflutti dividono la spiaggia in tratti più calmi. Guarda comunque la bandiera prima di entrare in acqua: con la mareggiata le onde arrivano anche qui.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Le spiagge più belle di Tenerife" },
            { href: "/planes-con-ninos-tenerife", label: "Tenerife con i bambini" },
          ],
        },
        {
          h: "Sport acquatici",
          p: [
            "In spiaggia di solito si noleggiano kayak, SUP e altre attività. È un buon posto per provare il SUP la prima volta, con l’acqua calma del mattino.",
            "Le barche per avvistare i cetacei, i catamarani e le moto d’acqua partono da Puerto Colón, poco più a sud. Ci si arriva a piedi lungo il lungomare.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Attività a Costa Adeje" },
            { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio e Puerto Colón" },
          ],
        },
        {
          h: "Con i bambini",
          p: [
            "Il Siam Park è a pochi minuti in auto, e anche l’Aqualand, a San Eugenio Alto, è vicino. Con l’acqua calma di Fañabé e il lungomare pianeggiante, ci si muove facilmente con il passeggino.",
            "D’estate il sole picchia già da metà mattina. Noleggia un ombrellone o scegli la mattina presto e il tardo pomeriggio.",
          ],
          links: [
            { href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Cosa fare a Tenerife con i bambini" },
          ],
        },
        {
          h: "Mangiare a Fañabé",
          p: [
            "Sul lungomare e nei centri commerciali alle spalle c’è di tutto: cucina canaria, italiani, steakhouse e fast food. Un po’ più economico di Playa del Duque.",
            "Per un gelato dopo il mare o un caffè con vista, il lungomare ha terrazze in quasi ogni tratto.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Ristoranti a Costa Adeje" },
            { href: "/tenerife/costa-adeje/dulces", label: "Gelati e dolci a Costa Adeje" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "Si trova a circa 20 minuti dall’aeroporto di Tenerife Sud. Gli autobus TITSA fermano sul viale principale. Lungo il lungomare arrivi a piedi a Playa del Duque o a Torviscas e Puerto Colón.",
            "In alta stagione parcheggiare vicino alla spiaggia è difficile. Se alloggi a Costa Adeje, vieni a piedi.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje", label: "Tutta Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Fañabé è una buona spiaggia per i bambini?", a: "Sì. È di sabbia, riparata dai frangiflutti e sorvegliata in stagione." },
        { q: "Cosa c’è vicino a Fañabé?", a: "Playa del Duque a nord, Torviscas e Puerto Colón a sud, e il Siam Park a pochi minuti in auto." },
        { q: "Si possono fare sport acquatici a Fañabé?", a: "Sì, in spiaggia di solito si noleggiano kayak e SUP. Barche e moto d’acqua partono da Puerto Colón." },
        { q: "C’è ombra sulla spiaggia di Fañabé?", a: "L’ombra naturale è poca. In spiaggia si noleggiano ombrelloni e lettini, e il lungomare ha terrazze dove ripararsi nelle ore più calde." },
        { q: "Fañabé o Playa del Duque?", a: "Fañabé è più lunga, più familiare e un po’ più economica per mangiare. Playa del Duque è più piccola ed esclusiva. Il lungomare le collega, quindi si passa dall’una all’altra a piedi." },
      ],
    },
    "costa-adeje/san-eugenio": {
      h1: "Cosa fare a San Eugenio (Costa Adeje)",
      metaTitle: "Cosa fare a San Eugenio, Costa Adeje: Aqualand e barche",
      metaDesc: "Cosa fare a San Eugenio, Costa Adeje: Aqualand, gite in barca da Puerto Colón, tour in moto da San Eugenio Alto, spiagge vicine e dove mangiare.",
      lead: "San Eugenio si trova tra Torviscas e Playa de las Américas. San Eugenio Bajo è sul mare, accanto a Puerto Colón; San Eugenio Alto sale verso l’interno, dove c’è l’Aqualand. Una zona pratica: barche, parco acquatico e spiaggia a due passi.",
      sections: [
        {
          h: "Puerto Colón e le gite in barca",
          p: [
            "Puerto Colón, a pochi minuti a piedi da San Eugenio Bajo, è il principale punto di partenza delle barche di Costa Adeje. Da qui partono uscite per vedere balene e delfini, catamarani, pesca e moto d’acqua.",
            "Le uscite del mattino hanno di solito il mare più calmo. Porta crema solare, una felpa e, se soffri il mal di mare, prendi qualcosa prima di salire a bordo.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Attività a Costa Adeje" },
            { href: "/categoria-producto/experiencias", label: "Esperienze a Tenerife" },
          ],
        },
        {
          h: "Aqualand",
          p: [
            "L’Aqualand Costa Adeje, il parco acquatico, è a San Eugenio Alto. Ha scivoli, piscine e aree per i più piccoli ed è un’alternativa più compatta al Siam Park.",
            "In alta stagione compra il biglietto in anticipo e arriva all’apertura per fare gli scivoli con meno coda.",
          ],
          links: [
            { href: "/planes-con-ninos-tenerife", label: "Tenerife con i bambini" },
            { href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Cosa fare a Tenerife con i bambini" },
          ],
        },
        {
          h: "Tour in moto",
          p: [
            "Da San Eugenio Alto partono anche tour in moto verso il Teide e la costa. Teide Moto Experience, partner di Vengapass, ha qui la sua base.",
            "La salita al Teide dal sud attraversa pinete e la temperatura cala parecchio. Porta vestiti caldi anche se sulla costa fa caldo.",
          ],
          links: [
            { href: "/vendors/teide-moto-experience", label: "Teide Moto Experience" },
            { href: "/tenerife/teide", label: "Parco Nazionale del Teide" },
          ],
        },
        {
          h: "Spiagge e cibo",
          p: [
            "Le spiagge più vicine sono Torviscas, Playa de El Bobo e la spiaggia di Puerto Colón. Di sabbia, con servizi e acqua riparata.",
            "Intorno a Puerto Colón ci sono ristoranti, bar e terrazze animati fino a tardi. Per una vera serata di festa, Las Verónicas, a Playa de las Américas, è a pochi minuti.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Ristoranti a Costa Adeje" },
            { href: "/tenerife/costa-adeje/bebidas", label: "Bar a Costa Adeje" },
            { href: "/que-hacer-en-tenerife-de-noche", label: "Tenerife di notte" },
          ],
        },
        {
          h: "Come arrivare",
          p: [
            "Si trova a circa 20 minuti dall’aeroporto di Tenerife Sud lungo la TF-1. Gli autobus TITSA fermano sul viale che attraversa la zona.",
            "San Eugenio Alto ha salite ripide: tornare a piedi dalla spiaggia è una bella arrampicata. Con bambini o con il caldo, meglio taxi o auto.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
          ],
        },
      ],
      faq: [
        { q: "Dove si trova l’Aqualand di Costa Adeje?", a: "A San Eugenio Alto, a pochi minuti in auto dalle spiagge di Costa Adeje." },
        { q: "Da dove partono le barche a Costa Adeje?", a: "Da Puerto Colón, accanto a San Eugenio Bajo." },
        { q: "Si va a piedi in spiaggia da San Eugenio?", a: "Da San Eugenio Bajo sì: Torviscas ed El Bobo sono a pochi minuti. Da San Eugenio Alto il ritorno è in salita." },
        { q: "San Eugenio è una buona base per soggiornare?", a: "Sì, se vuoi avere tutto vicino: barche a Puerto Colón, Aqualand, spiagge tranquille e la movida di Las Américas a pochi minuti. Scegli San Eugenio Bajo per evitare le salite." },
        { q: "Com'è San Eugenio di sera?", a: "Cena e drink intorno a Puerto Colón. Las Verónicas, a Playa de las Américas, è a pochi minuti." },
      ],
    },
  },
};
