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
      metaTitle: "Que faire à Los Cristianos : plages, bateaux et restaurants",
      metaDesc: "Que faire à Los Cristianos : plage de Las Vistas, ferry pour La Gomera, bateaux, plongée, Montaña de Guaza et poisson frais. Accès et conseils pratiques.",
      lead: "Los Cristianos était un village de pêcheurs de la commune d’Arona, et le port le rappelle encore. Aujourd’hui, on y trouve deux plages de sable, une promenade animée d’un bout à l’autre et le ferry pour La Gomera.",
      sections: [
        {
          h: "Les plages de Los Cristianos",
          p: [
            "La plage de Las Vistas est large, au sable clair, avec une eau calme grâce aux digues. Elle a des sauveteurs et des accès adaptés : idéale avec des enfants ou à mobilité réduite.",
            "La plage du village, à côté du port, est plus petite et plus locale. Depuis le sable, on voit les bateaux et le ferry entrer et sortir.",
            "À l’est du port, la côte devient rocheuse et le chemin vers la Montaña de Guaza commence.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Les plus belles plages de Tenerife" },
            { href: "/planes-con-ninos-tenerife", label: "Tenerife avec des enfants" },
          ],
        },
        {
          h: "Bateaux, plongée et La Gomera",
          p: [
            "Du port partent des bateaux pour voir globicéphales et dauphins, présents toute l’année dans le chenal entre Tenerife et La Gomera. La mer est souvent plus calme le matin.",
            "Des centres de plongée proposent baptêmes et plongées. L’eau est claire, et il n’est pas rare de croiser des tortues sur la côte sud.",
            "Le ferry pour San Sebastián de La Gomera part aussi d’ici. La traversée est courte et l’île se visite bien dans la journée. En haute saison, achetez le billet à l’avance et vérifiez les horaires.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/experiencias", label: "Activités à Los Cristianos" },
            { href: "/categoria-producto/experiencias", label: "Activités à Tenerife" },
          ],
        },
        {
          h: "Montaña de Guaza et balades",
          p: [
            "La Montaña de Guaza est un monument naturel protégé qui domine la ville. Un sentier monte depuis l’extrémité est de Los Cristianos jusqu’au plateau, avec vue sur toute la côte sud et La Gomera. Ça grimpe et il n’y a pas d’ombre : partez tôt et prenez de l’eau.",
            "Si vous préférez le plat, la promenade continue vers l’ouest jusqu’à Playa de las Américas et Costa Adeje. Plusieurs kilomètres en bord de mer, avec des terrasses en chemin.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Randonnées à Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Que faire gratuitement à Tenerife" },
          ],
        },
        {
          h: "Restaurants à Los Cristianos",
          p: [
            "Ici, on mange surtout du poisson et des fruits de mer près du port. Dans les rues derrière le front de mer, il y a des bars à tapas, des pizzerias et de la cuisine internationale moins chère.",
            "L’après-midi, la promenade du port est l’endroit idéal pour un café en regardant arriver le ferry. Et après le déjeuner, une glace sur le front de mer est presque obligatoire.",
          ],
          links: [
            { href: "/tenerife/los-cristianos/restaurantes", label: "Bons plans restaurants à Los Cristianos" },
            { href: "/tenerife/los-cristianos/dulces", label: "Glaces et douceurs à Los Cristianos" },
            { href: "/donde-comer-en-tenerife", label: "Où manger à Tenerife" },
          ],
        },
        {
          h: "Los Cristianos avec des enfants",
          p: [
            "La plage de Las Vistas est l’une des plus pratiques du sud avec des enfants : du sable, une eau calme et tout à portée de main. Une courte sortie en bateau pour voir les dauphins plaît à tous les âges.",
            "Siam Park est à environ 10 minutes en voiture. La promenade, plate et sans voitures, convient aux poussettes et aux petits vélos.",
          ],
          links: [{ href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Que faire à Tenerife avec des enfants" }],
        },
        {
          h: "Comment y aller et se déplacer",
          p: [
            "L’aéroport Tenerife Sud est à environ 15 minutes par la TF-1. La gare routière TITSA dessert Santa Cruz, Costa Adeje et Los Gigantes.",
            "Le centre se parcourt à pied. Se garer près du port est compliqué, surtout aux heures du ferry : laissez la voiture un peu plus haut et descendez à pied.",
            "Beaucoup de gens vivent ici toute l’année : la ville reste vivante hors saison.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Que faire à Los Cristianos avec des enfants ?", a: "La plage de Las Vistas, une sortie en bateau pour voir les dauphins et une glace sur la promenade. Siam Park est à 10 minutes en voiture." },
        { q: "Peut-on visiter La Gomera dans la journée depuis Los Cristianos ?", a: "Oui. Le ferry part du port de Los Cristianos pour San Sebastián de La Gomera. Vérifiez les horaires avant de partir." },
        { q: "Que faire à Los Cristianos le soir ?", a: "Dîner sur la promenade et prendre un verre en terrasse. Pour faire la fête, Las Verónicas à Playa de las Américas est à quelques minutes à pied." },
        { q: "Comment monter à la Montaña de Guaza ?", a: "Le sentier part de l’extrémité est de Los Cristianos. Il est raide et sans ombre : partez tôt, avec de bonnes chaussures et de l’eau. D’en haut, on voit toute la côte sud." },
      ],
    },

    "playa-de-las-americas": {
      metaTitle: "Que faire à Playa de las Américas : sorties et restaurants",
      metaDesc: "Que faire à Playa de las Américas : plage de Troya, El Camisón, surf, Las Verónicas, vie nocturne et restaurants. Accès et conseils pour sortir le soir.",
      lead: "Playa de las Américas est le coin le plus animé du sud, à cheval sur les communes d’Arona et d’Adeje. Plage et surf le jour ; terrasses, bars à cocktails et boîtes à deux pas de la mer le soir.",
      sections: [
        {
          h: "Les plages de Las Américas",
          p: [
            "La plage de Troya, côté Adeje, a du sable, des transats et une eau protégée. C’est la plus pratique pour se baigner, et aussi la plus fréquentée.",
            "La plage d’El Camisón, côté Arona, est plus calme et rejoint Los Cristianos par la promenade. Entre les deux, on trouve des passages rocheux et de petites plages de sable sombre.",
            "La promenade longe toute la côte. On peut aller à pied de Los Cristianos à Costa Adeje sans jamais marcher sur la route, avec des terrasses et des coins baignade en chemin.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Les plus belles plages de Tenerife" },
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
          ],
        },
        {
          h: "Surfer à Playa de las Américas",
          p: [
            "C’est l’un des spots de surf les plus connus de l’île. La Izquierda et El Conquistador sont des vagues sur fond de roche, plutôt pour surfeurs confirmés.",
            "Pour débuter, des écoles choisissent le spot le plus doux du jour et fournissent planche et combinaison. Les vagues dépendent de la houle et changent beaucoup d’un jour à l’autre.",
            "Si vous entrez par les rochers, mettez des chaussons. Et respectez les priorités au pic : les locaux y tiennent.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/experiencias", label: "Activités à Las Américas" },
            { href: "/categoria-producto/experiencias", label: "Activités à Tenerife" },
          ],
        },
        {
          h: "En journée",
          p: [
            "Siam Park est juste à côté, à la limite de Costa Adeje. Les bateaux d’observation des cétacés partent de Los Cristianos et de Puerto Colón, à quelques minutes en voiture ou à pied par la promenade.",
            "Le Teide est à environ une heure de route. Si le temps est gris ou venteux, un spa ou un long déjeuner font un bon plan B.",
          ],
          links: [
            { href: "/tenerife/teide", label: "Parc national du Teide" },
            { href: "/que-hacer-en-tenerife-cuando-llueve", label: "Que faire à Tenerife quand il pleut" },
          ],
        },
        {
          h: "Vie nocturne",
          p: [
            "Las Verónicas regroupe boîtes de nuit et bars face à la plage. La Golden Mile, la zone commerçante parallèle à la promenade, a des boutiques le jour et des terrasses avec concerts le soir.",
            "La nuit commence tard : beaucoup d’endroits ne se remplissent pas avant une heure du matin. Le plus souvent, on dîne sur la promenade, on prend un verre dans un bar à cocktails ou un rooftop, puis on continue.",
            "Pour rentrer, prenez un taxi ou marchez le long de la promenade. Il y a des stations de taxis près des zones de sortie.",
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
            "La cuisine est surtout internationale et pensée pour les touristes : grills, italiens, cuisine asiatique et petits-déjeuners à toute heure dans les centres commerciaux du front de mer.",
            "Pour manger plus canarien, éloignez-vous de deux rues de la promenade ou allez à Los Cristianos, où le poisson se mange près du port.",
          ],
          links: [
            { href: "/tenerife/playa-de-las-americas/restaurantes", label: "Bons plans restaurants à Las Américas" },
            { href: "/donde-comer-en-tenerife", label: "Où manger à Tenerife" },
          ],
        },
        {
          h: "Comment y aller et se déplacer",
          p: [
            "L’aéroport Tenerife Sud est à environ 20 minutes par la TF-1. Les bus TITSA s’arrêtent sur l’avenue principale et relient Santa Cruz et le reste du sud.",
            "Dans la station, presque tout se fait à pied. La voiture complique plus qu’elle n’aide : se garer près du front de mer est difficile, surtout le soir.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Où sortir à Playa de las Américas ?", a: "Las Verónicas est le cœur de la fête, avec boîtes et bars. Avant, dînez en terrasse sur la promenade et prenez un cocktail." },
        { q: "Que faire à Playa de las Américas quand il pleut ?", a: "Il pleut rarement dans le sud, mais si c’est le cas, un spa ou une sortie gourmande sont de bonnes options. Voir nos idées pour les jours de pluie." },
        { q: "Peut-on surfer à Playa de las Américas ?", a: "Oui. C’est l’un des spots les plus connus de l’île, avec des vagues de récif pour surfeurs confirmés et des écoles pour débutants." },
        { q: "Playa de las Américas convient-elle aux familles ?", a: "En journée, oui : la plage de Troya et la promenade sont pratiques avec des enfants, et Siam Park est à côté. Pour des nuits calmes, logez loin de Las Verónicas." },
        { q: "Peut-on aller à pied de Las Américas à Los Cristianos ?", a: "Oui. La promenade relie les deux en longeant la côte, en passant par la plage d’El Camisón. Une balade plate et agréable." },
      ],
    },

    "los-gigantes": {
      metaTitle: "Que faire à Los Gigantes : falaises et cétacés",
      metaDesc: "Que faire à Los Gigantes : bateaux au pied des falaises, dauphins et globicéphales, Playa de la Arena, couchers de soleil et Masca. Conseils et accès.",
      lead: "Los Gigantes est une petite ville de la commune de Santiago del Teide, au pied de falaises qui plongent à pic dans la mer. C’est l’un des meilleurs endroits d’Europe pour voir des cétacés, et l’un des plus beaux couchers de soleil du sud.",
      sections: [
        {
          h: "Bateaux et observation des cétacés",
          p: [
            "Le grand classique, c’est la sortie en bateau depuis le port de plaisance. On voit les falaises d’en bas et, presque toujours, des globicéphales tropicaux et des grands dauphins, qui vivent toute l’année dans le chenal entre Tenerife et La Gomera.",
            "Il y a des sorties courtes de deux heures environ et d’autres plus longues, avec une pause baignade dans une crique au pied des falaises. Certaines vont jusqu’à l’embouchure du ravin de Masca. La mer est souvent plus calme le matin.",
            "Choisissez un opérateur avec le label d’observation responsable : il garde ses distances et ne poursuit pas les animaux.",
          ],
          links: [
            { href: "/tenerife/los-gigantes/experiencias", label: "Sorties en bateau et activités à Los Gigantes" },
            { href: "/categoria-producto/experiencias", label: "Activités à Tenerife" },
          ],
        },
        {
          h: "Plages et piscines",
          p: [
            "La Playa de la Arena, à Puerto Santiago, est une plage de sable noir volcanique, souvent pavillon bleu. Elle a des services et une promenade avec terrasses.",
            "À côté du port de Los Gigantes se trouve la petite plage de Los Guíos, sable noir au pied de la falaise. Elle est parfois fermée à cause du risque de chutes de pierres : respectez la signalisation.",
            "Près du port, il y a aussi des piscines d’eau de mer, pratiques quand la mer est agitée. Avec de la houle, évitez de vous baigner sur la côte rocheuse.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Les plus belles plages de Tenerife" },
            { href: "/tenerife/top-10/piscinas-naturales-de-tenerife", label: "Piscines naturelles de Tenerife" },
          ],
        },
        {
          h: "Belvédères et coucher de soleil",
          p: [
            "Le mirador d’Archipenque, au-dessus de la ville, offre la vue classique sur les falaises et le port. Allez-y l’après-midi, quand le soleil éclaire la paroi.",
            "La côte est tournée vers l’ouest : le soleil se couche sur la mer, face à La Gomera. Les terrasses du port et la promenade de Playa de la Arena sont de bons endroits pour le regarder.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-atardeceres-de-tenerife", label: "Les plus beaux couchers de soleil de Tenerife" },
            { href: "/tenerife/top-10/miradores-de-tenerife", label: "Belvédères de Tenerife" },
          ],
        },
        {
          h: "Masca et les environs",
          p: [
            "Masca, le hameau du ravin, est à une demi-heure environ par une route de montagne étroite et pleine de virages. Ça vaut le détour, mais roulez doucement et sans chercher à doubler.",
            "Le sentier du ravin de Masca descend jusqu’à la mer et son accès est réglementé, avec réservation et règles qui changent. Avant d’y aller, vérifiez sur le site officiel du Cabildo s’il est ouvert et comment réserver.",
            "Garachico et le nord sont à environ 40 minutes en passant par Santiago del Teide.",
          ],
          links: [
            { href: "/tenerife/garachico", label: "Garachico" },
            { href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Randonnées à Tenerife" },
          ],
        },
        {
          h: "Où manger",
          p: [
            "Autour du port, on trouve des restaurants de poisson et des terrasses pour le coucher de soleil. Le coin est bien plus calme que le reste du sud, avec beaucoup d’habitués qui restent plusieurs semaines.",
            "Puerto Santiago et les abords de la Playa de la Arena offrent plus de choix, de la cuisine canarienne à l’internationale.",
          ],
          links: [{ href: "/tenerife/los-gigantes/restaurantes", label: "Restaurants à Los Gigantes" }],
        },
        {
          h: "Comment y aller",
          p: [
            "Comptez environ 30 minutes en voiture depuis Costa Adeje et 40 depuis l’aéroport Tenerife Sud. Des bus TITSA partent de Los Cristianos et de Playa de las Américas.",
            "Le parking du port se remplit aux heures de départ des bateaux. Prévoyez de la marge, ou garez-vous plus haut et descendez à pied.",
          ],
          links: [
            { href: "/tenerife/costa-adeje", label: "Costa Adeje" },
            { href: "/tenerife/top-10/que-ver-en-el-sur-de-tenerife", label: "Que voir dans le sud de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "Quand voit-on des dauphins à Los Gigantes ?", a: "Toute l’année. Globicéphales et grands dauphins vivent dans la zone. La mer est souvent plus calme le matin." },
        { q: "Comment choisir un bateau pour observer les cétacés ?", a: "Choisissez un opérateur avec le label d’observation responsable : il respecte les distances et les temps d’approche." },
        { q: "Que faire à Los Gigantes avec des enfants ?", a: "Une courte sortie en bateau, la Playa de la Arena et les piscines d’eau de mer près du port." },
        { q: "Peut-on aller à Masca depuis Los Gigantes ?", a: "Oui, en voiture par une route de montagne, en une demi-heure environ. Pour descendre le ravin à pied, consultez d’abord les règles d’accès et la réservation sur le site du Cabildo." },
        { q: "Où voir le coucher de soleil à Los Gigantes ?", a: "Depuis les terrasses du port, la promenade de Playa de la Arena ou le mirador d’Archipenque. Le soleil se couche sur la mer, face à La Gomera." },
      ],
    },

    "el-medano": {
      metaTitle: "Que faire à El Médano : kitesurf, plages et Montaña Roja",
      metaDesc: "Que faire à El Médano : kitesurf et windsurf, Montaña Roja, plage de La Tejita, Montaña Pelada et terrasses décontractées. À 10 minutes de Tenerife Sud.",
      lead: "El Médano est un village balnéaire de la commune de Granadilla de Abona, où le vent souffle presque toute l’année. Public jeune, sports nautiques, deux collines volcaniques à gravir et moins de grands hôtels que dans le reste du sud.",
      sections: [
        {
          h: "Kitesurf et windsurf",
          p: [
            "C’est l’un des meilleurs spots d’Europe pour le kitesurf et le windsurf. L’alizé souffle du nord-est la plus grande partie de l’année et forcit en général vers midi et l’après-midi.",
            "Des écoles accueillent les vrais débutants et louent du matériel. Les windsurfeurs partent plutôt d’El Cabezo, à l’ouest du village. Les kitesurfeurs se retrouvent sur la longue plage qui file vers la Montaña Roja.",
            "Pour une première fois, passez par une école. Le vent peut être irrégulier et pousser vers le large, et les moniteurs savent quel spot utiliser selon le jour.",
          ],
          links: [
            { href: "/tenerife/el-medano/experiencias", label: "Activités à El Médano" },
            { href: "/categoria-producto/experiencias", label: "Activités à Tenerife" },
          ],
        },
        {
          h: "Les plages d’El Médano",
          p: [
            "La plage principale, au sable doré, longe tout le front de mer du village. Derrière, la promenade en bois de Leocadio Machado mène à pied jusqu’au pied de la Montaña Roja.",
            "De l’autre côté de la colline s’étend La Tejita : longue, ouverte et sans immeubles en bord de mer. Par vent faible, c’est l’une des plus belles plages du sud. Par vent fort, le sable vole.",
            "À l’ouest du village, la côte devient rocheuse autour d’El Cabezo, plutôt pour regarder les véliplanchistes que pour se baigner.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Les plus belles plages de Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Que faire gratuitement à Tenerife" },
          ],
        },
        {
          h: "Balades : Montaña Roja et Montaña Pelada",
          p: [
            "La Montaña Roja est une réserve naturelle. Un sentier court et balisé monte au sommet, avec vue sur La Tejita, le village et, par temps clair, le Teide. Aucune ombre : prenez de l’eau et un chapeau, et évitez le milieu de journée.",
            "À l’est, la Montaña Pelada est un cône volcanique en bord de mer, avec un sentier qui mène à son cratère. Moins connue, plus tranquille. Sur les deux balades, restez sur le chemin : ce sont des espaces protégés.",
          ],
          links: [{ href: "/tenerife/top-10/mejores-rutas-de-senderismo-en-tenerife", label: "Randonnées à Tenerife" }],
        },
        {
          h: "Manger et boire un verre",
          p: [
            "La place près de la plage est le cœur du village : terrasses, cafés et cuisine simple. L’ambiance est décontractée, avec beaucoup d’habitants, de surfeurs et d’étrangers qui passent ici une partie de l’année.",
            "Pour le poisson, beaucoup vont à Los Abrigos, un petit port de pêche à quelques minutes en voiture vers l’ouest, avec des restaurants sur le quai.",
            "En fin d’après-midi, la promenade s’anime. Un café ou une bière face à la mer, c’est le plan le plus typique d’El Médano.",
          ],
          links: [
            { href: "/tenerife/el-medano/restaurantes", label: "Restaurants à El Médano" },
            { href: "/tenerife/el-medano/bebidas", label: "Bars à El Médano" },
          ],
        },
        {
          h: "Comment y aller et conseils",
          p: [
            "Le village est à environ 10 minutes de l’aéroport Tenerife Sud et à 25 de Los Cristianos par la TF-1. Les avions passent tout près et font partie du décor. Les bus TITSA le relient à Santa Cruz et au sud.",
            "Se garer dans le centre est difficile le week-end, quand les gens viennent de toute l’île. Arrivez tôt ou laissez la voiture à l’entrée du village.",
            "Le vent souffle surtout l’après-midi : pour une journée de plage tranquille, venez le matin. Prévoyez une petite laine, car le vent rafraîchit. Et mettez de la crème : la brise cache la force du soleil.",
          ],
          links: [
            { href: "/tenerife/los-cristianos", label: "Los Cristianos" },
            { href: "/tenerife/top-10/que-ver-en-el-sur-de-tenerife", label: "Que voir dans le sud de Tenerife" },
          ],
        },
      ],
      faq: [
        { q: "Que faire à El Médano si l’on ne fait pas de kitesurf ?", a: "Monter à la Montaña Roja ou à la Montaña Pelada, se baigner à La Tejita, flâner sur la promenade Leocadio Machado et finir l’après-midi en terrasse sur la place." },
        { q: "Y a-t-il beaucoup de vent à El Médano ?", a: "Oui, presque toute l’année, surtout l’après-midi. C’est pour ça que les kitesurfeurs et les véliplanchistes l’adorent." },
        { q: "Peut-on apprendre le kitesurf à El Médano sans expérience ?", a: "Oui. Les écoles proposent des cours pour débutants, matériel compris. On commence sur le sable avec l’aile, puis on passe dans l’eau progressivement, toujours avec un moniteur." },
        { q: "El Médano convient-il aux enfants ?", a: "Oui, surtout les jours de vent faible et le matin. La plage principale est en sable et la promenade est plate. Par vent fort, le sable soulevé est pénible." },
        { q: "Comment aller à El Médano ?", a: "En voiture, environ 10 minutes depuis l’aéroport Tenerife Sud par la TF-1. Des bus TITSA y vont aussi depuis Santa Cruz et le sud." },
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
      metaTitle: "Que faire à La Caleta, Costa Adeje : criques et poisson",
      metaDesc: "Que faire à La Caleta, Costa Adeje : village de pêcheurs, restaurants de poisson, criques, balade vers Playa del Duque et coucher de soleil sur La Gomera.",
      lead: "La Caleta est l’ancien village de pêcheurs tout au nord de Costa Adeje. Petit, au bord de l’eau, et réputé pour ses dîners de poisson face à La Gomera. C’est le coin le plus calme de la côte, sans grande avenue entre les maisons et la mer.",
      sections: [
        {
          h: "Que faire à La Caleta",
          p: [
            "Le village a une petite crique de galets et de sable sombre, avec quelques barques tirées au sec. L’eau est souvent calme, et un simple masque suffit pour voir des poissons autour des rochers.",
            "Vers le sud, la promenade mène à Playa del Duque en 15 minutes à pied environ. C’est le plus joli tronçon pour marcher en fin d’après-midi, quand le soleil descend derrière La Gomera.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje/experiencias", label: "Activités à Costa Adeje" },
          ],
        },
        {
          h: "Le sentier de Diego Hernández",
          p: [
            "Au nord du village, un chemin de terre longe la côte jusqu’à la plage de Diego Hernández. Pas de route : on n’y arrive qu’à pied.",
            "La plage a du sable clair et une eau limpide, mais ni buvette, ni transats, ni ombre. Prévoyez de l’eau, un chapeau et de vraies chaussures : le chemin a des pierres qui roulent et quelques montées. En été, évitez le milieu de journée.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Les plus belles plages de Tenerife" },
            { href: "/tenerife/top-10/que-hacer-gratis-en-tenerife", label: "Que faire gratuitement à Tenerife" },
          ],
        },
        {
          h: "Manger à La Caleta",
          p: [
            "C’est le secteur de Costa Adeje qui compte le plus de restaurants de poisson et de fruits de mer au bord de l’eau. On commande d’habitude le poisson du jour, des papas arrugadas au mojo et quelques fruits de mer à partager.",
            "Le soir, les terrasses se remplissent pour le coucher du soleil : réservez et demandez une table en premier rang. À midi, il y a plus de place et l’ambiance est plus détendue.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurants à Costa Adeje" },
            { href: "/cena-romantica-tenerife", label: "Dîner romantique à Tenerife" },
            { href: "/planes-en-pareja-tenerife", label: "Idées en amoureux" },
          ],
        },
        {
          h: "Couchers de soleil et fêtes",
          p: [
            "La Caleta regarde vers l’ouest, avec La Gomera juste en face. C’est l’un des meilleurs endroits du sud pour voir le coucher du soleil sans quitter la promenade.",
            "En janvier, le village fête son saint patron, San Sebastián, autour de la petite chapelle du même nom. C’est une fête populaire avec une romería au cours de laquelle on mène les animaux jusqu’à la mer.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-atardeceres-de-tenerife", label: "Plus beaux couchers de soleil de Tenerife" },
            { href: "/tenerife/top-10/fiestas-de-tenerife", label: "Fêtes de Tenerife" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "Comptez environ 25 minutes depuis l’aéroport de Tenerife Sud par la TF-1. Les bus TITSA s’arrêtent dans le haut du village. Depuis le reste de Costa Adeje, on y va facilement à pied par la promenade.",
            "En voiture, les places sont rares dans le village et partent vite à l’heure du déjeuner et au coucher du soleil. Si possible, venez à pied ou en taxi.",
          ],
          links: [{ href: "/tenerife/costa-adeje", label: "Tout Costa Adeje" }],
        },
      ],
      faq: [
        { q: "Que faire à La Caleta ?", a: "Se baigner dans la crique, marcher jusqu’à la plage de Diego Hernández et dîner de poisson face à la mer au coucher du soleil." },
        { q: "Peut-on aller à pied de La Caleta à Playa del Duque ?", a: "Oui, par la promenade, en 15 minutes environ." },
        { q: "Comment accéder à la plage de Diego Hernández ?", a: "Uniquement à pied, par un sentier côtier qui part du nord de La Caleta. Il n’y a aucun service : emportez de l’eau et de quoi vous protéger du soleil." },
        { q: "La Caleta est-elle adaptée aux couples ?", a: "Oui. C’est calme, et un dîner en bord de mer y est un classique en amoureux." },
      ],
    },
    "costa-adeje/playa-del-duque": {
      h1: "Que faire à Playa del Duque (Costa Adeje)",
      metaTitle: "Que faire à Playa del Duque : plage, spa et restaurants",
      metaDesc: "Que faire à Playa del Duque, Costa Adeje : plage de sable doré, promenade, spas d’hôtel, shopping et restaurants avec vue. Comment y aller et conseils.",
      lead: "Playa del Duque est le secteur le plus soigné de Costa Adeje. Sable doré, grands hôtels, promenade en bord de mer et centre commercial Plaza del Duque. L’endroit idéal pour une journée de plage sans effort et un dîner avec vue.",
      sections: [
        {
          h: "La plage",
          p: [
            "La plage a du sable clair, des transats et des parasols à louer, des douches et une eau calme presque toute l’année. Des sauveteurs sont présents en saison.",
            "Elle est de taille moyenne : en août et à Pâques, elle se remplit tôt. Pour être au premier rang, arrivez dès le matin.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Les plus belles plages de Tenerife" },
          ],
        },
        {
          h: "La promenade",
          p: [
            "La promenade relie La Caleta au nord à Fañabé et Torviscas au sud. Elle est plate, bien entretenue et praticable en poussette ou en fauteuil roulant presque partout.",
            "Il faut environ 15 minutes pour rejoindre La Caleta. Vers le sud, une bonne demi-heure vous mène au secteur de Puerto Colón, d’où partent les bateaux.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/la-caleta", label: "La Caleta" },
            { href: "/tenerife/costa-adeje/experiencias", label: "Activités à Costa Adeje" },
          ],
        },
        {
          h: "Spa et détente",
          p: [
            "Beaucoup d’hôtels du secteur ouvrent leur spa aux clients extérieurs, avec parcours aquatique, sauna et massages. Une bonne idée pour un après-midi nuageux ou le dernier jour du séjour.",
            "Réservez à l’avance, surtout le week-end, et demandez si la serviette et le peignoir sont compris.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/bienestar", label: "Spas à Costa Adeje" },
            { href: "/spa-tenerife", label: "Spa à Tenerife" },
          ],
        },
        {
          h: "Manger et faire du shopping",
          p: [
            "Sur la promenade et à Plaza del Duque, on trouve des restaurants avec terrasse, des cafés et des boutiques de mode. C’est le secteur le plus cher du sud.",
            "Pour manger moins cher, marchez vers Fañabé ou Torviscas. Pour du poisson au bord de l’eau, La Caleta est à deux pas. Au coucher du soleil, les terrasses tournées vers La Gomera sont les plus prisées.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurants à Costa Adeje" },
            { href: "/cena-romantica-tenerife", label: "Dîner romantique à Tenerife" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "Comptez environ 20 minutes depuis l’aéroport de Tenerife Sud par la TF-1. Les bus TITSA s’arrêtent sur l’avenue principale, et un parking public proche de la plage se remplit vite.",
            "Si vous logez à Fañabé ou à Torviscas, le plus simple est de venir à pied par la promenade.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/costa-adeje", label: "Tout Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Playa del Duque convient-elle aux enfants ?", a: "Oui. L’eau y est généralement calme et la plage est bien équipée. Fañabé, juste à côté, est encore plus familiale." },
        { q: "Où se garer à Playa del Duque ?", a: "Il y a un parking public près de la plage et dans la zone commerciale. En haute saison, il est vite complet." },
        { q: "Que faire à Playa del Duque par temps nuageux ?", a: "Un parcours spa, une balade jusqu’à La Caleta ou du shopping à Plaza del Duque." },
        { q: "Quelles plages se trouvent près de Playa del Duque ?", a: "Au nord, la crique de La Caleta et, plus loin à pied, la plage de Diego Hernández. Au sud, Fañabé et Torviscas, toutes reliées par la promenade." },
        { q: "Playa del Duque est-elle chère ?", a: "C’est le secteur le plus cher du sud pour manger et dormir. La plage et la promenade sont gratuites, et Fañabé ou Torviscas, à quelques minutes à pied, offrent des options moins chères." },
      ],
    },
    "costa-adeje/fanabe": {
      h1: "Que faire à Fañabé (Costa Adeje)",
      metaTitle: "Que faire à Fañabé, Costa Adeje : plage et familles",
      metaDesc: "Que faire à Fañabé, Costa Adeje : longue plage de sable, promenade en bord de mer, sports nautiques, Siam Park tout près et restaurants pour tous les budgets.",
      lead: "Fañabé est la longue plage au centre de Costa Adeje. Du sable, une promenade, des hôtels familiaux et des terrasses pour tous les budgets. Elle se trouve entre Playa del Duque et Torviscas, et presque tout se fait à pied.",
      sections: [
        {
          h: "La plage de Fañabé",
          p: [
            "La plage est large, avec transats, douches, sauveteurs en saison et une eau abritée par des digues. C’est l’une des plages du sud les plus pratiques avec des enfants.",
            "Les digues découpent la plage en sections plus calmes. Regardez quand même le drapeau avant de vous baigner : par forte houle, les vagues arrivent aussi ici.",
          ],
          links: [
            { href: "/tenerife/top-10/mejores-playas-de-tenerife", label: "Les plus belles plages de Tenerife" },
            { href: "/planes-con-ninos-tenerife", label: "Tenerife en famille" },
          ],
        },
        {
          h: "Sports nautiques",
          p: [
            "On peut souvent louer kayaks, paddles et autres activités sur la plage. C’est un bon endroit pour s’essayer au paddle, dans l’eau calme du matin.",
            "Les bateaux d’observation des cétacés, les catamarans et les jet-skis partent de Puerto Colón, juste au sud. On y va à pied par la promenade.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Activités à Costa Adeje" },
            { href: "/tenerife/costa-adeje/san-eugenio", label: "San Eugenio et Puerto Colón" },
          ],
        },
        {
          h: "Avec des enfants",
          p: [
            "Siam Park est à quelques minutes en voiture, et Aqualand, à San Eugenio Alto, n’est pas loin non plus. Avec l’eau calme de Fañabé et la promenade plate, on circule facilement en poussette.",
            "En été, le soleil tape fort dès le milieu de matinée. Louez un parasol ou privilégiez le début de matinée et la fin d’après-midi.",
          ],
          links: [
            { href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Que faire à Tenerife avec des enfants" },
          ],
        },
        {
          h: "Manger à Fañabé",
          p: [
            "Sur la promenade et dans les centres commerciaux juste derrière, il y a de tout : cuisine canarienne, italiens, grills et restauration rapide. Un peu moins cher qu’à Playa del Duque.",
            "Pour une glace après la plage ou un café avec vue, la promenade a des terrasses sur presque chaque tronçon.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurants à Costa Adeje" },
            { href: "/tenerife/costa-adeje/dulces", label: "Glaces et douceurs à Costa Adeje" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "Comptez environ 20 minutes depuis l’aéroport de Tenerife Sud. Les bus TITSA s’arrêtent sur l’avenue principale. La promenade mène à pied à Playa del Duque ou à Torviscas et Puerto Colón.",
            "Se garer près de la plage est difficile en haute saison. Si vous logez à Costa Adeje, venez à pied.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/playa-del-duque", label: "Playa del Duque" },
            { href: "/tenerife/costa-adeje", label: "Tout Costa Adeje" },
          ],
        },
      ],
      faq: [
        { q: "Fañabé est-elle une bonne plage pour les enfants ?", a: "Oui. Elle est sablonneuse, abritée par des digues et surveillée en saison." },
        { q: "Qu’y a-t-il près de Fañabé ?", a: "Playa del Duque au nord, Torviscas et Puerto Colón au sud, et Siam Park à quelques minutes en voiture." },
        { q: "Peut-on faire des sports nautiques à Fañabé ?", a: "Oui, on peut généralement louer kayaks et paddles sur la plage. Bateaux et jet-skis partent de Puerto Colón." },
        { q: "Y a-t-il de l’ombre sur la plage de Fañabé ?", a: "L’ombre naturelle est rare. On loue parasols et transats sur la plage, et la promenade a des terrasses pour s’abriter aux heures chaudes." },
        { q: "Fañabé ou Playa del Duque ?", a: "Fañabé est plus longue, plus familiale et un peu moins chère pour manger. Playa del Duque est plus petite et plus chic. La promenade les relie : on passe de l’une à l’autre à pied." },
      ],
    },
    "costa-adeje/san-eugenio": {
      h1: "Que faire à San Eugenio (Costa Adeje)",
      metaTitle: "Que faire à San Eugenio, Costa Adeje : Aqualand et bateaux",
      metaDesc: "Que faire à San Eugenio, Costa Adeje : Aqualand, sorties en mer depuis Puerto Colón, balades à moto depuis San Eugenio Alto, plages proches et où manger.",
      lead: "San Eugenio se situe entre Torviscas et Playa de las Américas. San Eugenio Bajo est au bord de la mer, près de Puerto Colón ; San Eugenio Alto grimpe vers l’intérieur, jusqu’à Aqualand. Un secteur pratique : bateaux, parc aquatique et plage à deux pas.",
      sections: [
        {
          h: "Puerto Colón et les sorties en mer",
          p: [
            "Puerto Colón, à quelques minutes à pied de San Eugenio Bajo, est le principal point de départ des bateaux à Costa Adeje. On y part observer baleines et dauphins, en catamaran, à la pêche ou en jet-ski.",
            "Les sorties du matin ont souvent une mer plus calme. Prévoyez crème solaire, une petite laine et, si vous êtes sujet au mal de mer, prenez quelque chose avant d’embarquer.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/experiencias", label: "Activités à Costa Adeje" },
            { href: "/categoria-producto/experiencias", label: "Expériences à Tenerife" },
          ],
        },
        {
          h: "Aqualand",
          p: [
            "Aqualand Costa Adeje, le parc aquatique, se trouve à San Eugenio Alto. Toboggans, piscines et espaces pour les tout-petits : c’est une alternative plus compacte à Siam Park.",
            "En haute saison, achetez vos billets à l’avance et arrivez à l’ouverture pour faire les toboggans avec moins d’attente.",
          ],
          links: [
            { href: "/planes-con-ninos-tenerife", label: "Tenerife en famille" },
            { href: "/tenerife/top-10/que-hacer-en-tenerife-con-ninos", label: "Que faire à Tenerife avec des enfants" },
          ],
        },
        {
          h: "Balades à moto",
          p: [
            "Des balades à moto vers le Teide et la côte partent aussi de San Eugenio Alto. Teide Moto Experience, partenaire de Vengapass, y a sa base.",
            "La montée vers le Teide depuis le sud traverse des pinèdes et la température chute nettement. Emportez des vêtements chauds, même s’il fait chaud sur la côte.",
          ],
          links: [
            { href: "/vendors/teide-moto-experience", label: "Teide Moto Experience" },
            { href: "/tenerife/teide", label: "Parc national du Teide" },
          ],
        },
        {
          h: "Plages et restaurants",
          p: [
            "Les plages les plus proches sont Torviscas, Playa de El Bobo et la plage de Puerto Colón. Du sable, des services et une eau abritée.",
            "Autour de Puerto Colón, restaurants, bars et terrasses restent animés tard. Pour une vraie sortie, Las Verónicas, à Playa de las Américas, est à quelques minutes.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/restaurantes", label: "Restaurants à Costa Adeje" },
            { href: "/tenerife/costa-adeje/bebidas", label: "Bars à Costa Adeje" },
            { href: "/que-hacer-en-tenerife-de-noche", label: "Tenerife la nuit" },
          ],
        },
        {
          h: "Comment y aller",
          p: [
            "Comptez environ 20 minutes depuis l’aéroport de Tenerife Sud par la TF-1. Les bus TITSA s’arrêtent sur l’avenue qui traverse le secteur.",
            "San Eugenio Alto est en pente raide : remonter à pied depuis la plage est une vraie grimpette. Avec des enfants ou par forte chaleur, prenez un taxi ou la voiture.",
          ],
          links: [
            { href: "/tenerife/costa-adeje/fanabe", label: "Fañabé" },
            { href: "/tenerife/playa-de-las-americas", label: "Playa de las Américas" },
          ],
        },
      ],
      faq: [
        { q: "Où se trouve Aqualand à Costa Adeje ?", a: "À San Eugenio Alto, à quelques minutes en voiture des plages de Costa Adeje." },
        { q: "D’où partent les bateaux à Costa Adeje ?", a: "De Puerto Colón, à côté de San Eugenio Bajo." },
        { q: "Peut-on aller à la plage à pied depuis San Eugenio ?", a: "Depuis San Eugenio Bajo, oui : Torviscas et El Bobo sont à quelques minutes. Depuis San Eugenio Alto, le retour se fait en montée." },
        { q: "San Eugenio est-il un bon point de chute ?", a: "Oui, si vous voulez tout avoir à proximité : bateaux à Puerto Colón, Aqualand, plages calmes et l’animation de Las Américas à quelques minutes. Choisissez San Eugenio Bajo pour éviter les côtes." },
        { q: "Comment est San Eugenio le soir ?", a: "Dîner et un verre autour de Puerto Colón. Las Verónicas, à Playa de las Américas, est à quelques minutes." },
      ],
    },
  },
};
