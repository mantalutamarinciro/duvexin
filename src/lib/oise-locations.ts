import type { Metadata } from "next";

const BASE_URL = "https://demenagementduvexin.fr";

export type OiseLocationKind = "department" | "city";

export type OiseLocationId =
  | "oise"
  | "beauvais"
  | "compiegne"
  | "creil"
  | "nogent-sur-oise"
  | "senlis"
  | "crepy-en-valois"
  | "montataire"
  | "meru"
  | "noyon"
  | "pont-sainte-maxence"
  | "chantilly"
  | "clermont"
  | "chambly"
  | "lamorlaye"
  | "gouvieux";

export type OiseFaq = {
  question: string;
  answer: string;
};

export type OiseLocation = {
  id: OiseLocationId;
  kind: OiseLocationKind;
  name: string;
  route: string;
  postalCode?: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  heroLead: string;
  introTitle: string;
  intro: string[];
  localProof: string;
  accessTitle: string;
  accessPoints: string[];
  priceGuide?: string;
  conversionTitle: string;
  conversionText: string;
  nearby: OiseLocationId[];
  faqs: OiseFaq[];
};

const commonFaqs = {
  quote: {
    question: "Comment obtenir un devis de déménagement dans l'Oise ?",
    answer:
      "Vous pouvez demander un devis en ligne en quelques minutes. Nous analysons le volume, les accès, la distance, les contraintes de stationnement et la formule souhaitée afin de vous transmettre une estimation claire, personnalisée et exploitable après étude de votre demande.",
  },
  parking: {
    question: "Pouvez-vous gérer les accès et le stationnement ?",
    answer:
      "Les accès et le stationnement sont étudiés avant le devis. Selon la commune, l’adresse et la formule retenue, la proposition précise les démarches nécessaires, les informations à fournir et l’usage éventuel d’un monte-meubles.",
  },
  services: {
    question: "Intervenez-vous pour les particuliers et les entreprises ?",
    answer:
      "Oui. Nos équipes prennent en charge les déménagements de logements, maisons, appartements, bureaux, archives, mobilier professionnel et petits volumes, avec une formule ajustée au niveau d'accompagnement souhaité.",
  },
};

export const OISE_LOCATIONS: OiseLocation[] = [
  {
    id: "oise",
    kind: "department",
    name: "Oise",
    route: "/demenagement-oise-60",
    postalCode: "60",
    title: "Déménageur dans l’Oise (60) | Beauvais, Compiègne, Creil",
    description:
      "Préparez votre déménagement dans l’Oise : Beauvais, Compiègne, Creil, Senlis, Chantilly, Méru et Noyon. Accès, volume, trajet et devis personnalisé.",
    eyebrow: "Département 60",
    h1: "Votre déménageur dans l'Oise (60)",
    heroLead:
      "Préparez votre déménagement dans l’Oise, entre Beauvaisis, Compiégnois, bassin creillois, Valois, Clermontois et sud du département.",
    introTitle: "Un département stratégique entre Hauts-de-France et Île-de-France",
    intro: [
      "L'Oise concentre des profils de déménagement très différents : appartements en centre-ville à Beauvais ou Compiègne, maisons familiales autour de Senlis et Chantilly, logements collectifs dans le bassin creillois, pavillons du Pays de Valois, résidences proches des gares et mutations professionnelles vers Paris.",
      "Cette diversité demande une préparation précise : accès aux deux adresses, étage, ascenseur, portage, stationnement, volume et trajet sur l’A1, l’A16, la N31, la D1016 ou les axes de la vallée de l’Oise.",
    ],
    localProof:
      "La visite ou l’analyse technique permet de vérifier le passage du mobilier, les parties communes, les accès du véhicule et les prestations à inscrire dans la proposition.",
    accessTitle: "Nos priorités logistiques dans le 60",
    accessPoints: [
      "Centres anciens : rues étroites, stationnement et distance de portage.",
      "Résidences et copropriétés : ascenseurs, protections, horaires autorisés.",
      "Maisons et pavillons : accès camion, allées, portails, jardins, volumes lourds.",
      "Entreprises : mobilier, archives, informatique, accès et calendrier de l’activité.",
    ],
    conversionTitle: "Un devis détaillé pour votre projet dans l’Oise",
    conversionText:
      "Votre devis précise la formule, le volume, les accès, les protections prévues et les options retenues : monte-meubles éventuel, emballage, démontage, stockage ou trajet longue distance.",
    nearby: [
      "beauvais",
      "compiegne",
      "creil",
      "senlis",
      "chantilly",
      "meru",
      "noyon",
      "clermont",
    ],
    faqs: [
      commonFaqs.quote,
      commonFaqs.parking,
      {
        question: "Quelles villes de l'Oise couvrez-vous en priorité ?",
        answer:
          "Nous ciblons en priorité Beauvais, Compiègne, Creil, Nogent-sur-Oise, Senlis, Crépy-en-Valois, Montataire, Méru, Noyon, Pont-Sainte-Maxence, Chantilly, Clermont, Chambly, Lamorlaye et Gouvieux, tout en pouvant organiser un déménagement ailleurs dans le département.",
      },
      commonFaqs.services,
    ],
  },
  {
    id: "beauvais",
    kind: "city",
    name: "Beauvais",
    route: "/demenagement-beauvais-60000",
    postalCode: "60000",
    title: "Déménagement Beauvais (60000) | Déménageur Oise, devis gratuit",
    description:
      "Déménageur à Beauvais (60000) pour appartements, maisons et entreprises. Organisation locale, stationnement, protection du mobilier et devis gratuit personnalisé.",
    eyebrow: "Préfecture de l'Oise",
    h1: "Déménagement à Beauvais",
    heroLead:
      "Une solution fiable pour déménager à Beauvais, du centre-ville aux quartiers Saint-Jean, Argentine, Voisinlieu, Marissel ou aux communes du Beauvaisis.",
    introTitle: "Beauvais demande une logistique souple et très préparée",
    intro: [
      "À Beauvais, un déménagement peut vite changer de nature selon le quartier : centre ancien autour de la cathédrale, immeubles collectifs, zones pavillonnaires, résidences récentes ou locaux professionnels du Beauvaisis.",
      "Nous adaptons l'équipe, le camion et les protections à vos contraintes : accès, étage, ascenseur, volume, fragiles, stationnement et trajet vers votre nouvelle adresse.",
    ],
    localProof:
      "Notre approche privilégie l'anticipation : repérage des accès, protection des parties communes, emballage du fragile et coordination précise du jour J.",
    accessTitle: "Points sensibles à Beauvais",
    accessPoints: [
      "Centre-ville : rues contraintes et zones de stationnement à anticiper.",
      "Quartiers résidentiels : accès camion, allées, portails, mobilier volumineux.",
      "Bureaux et commerces : transfert planifié pour limiter l'interruption d'activité.",
      "Départs longue distance : optimisation du chargement et des trajets depuis l'A16.",
    ],
    conversionTitle: "Un devis clair pour Beauvais",
    conversionText:
      "Nous dimensionnons votre devis selon le volume réel, les accès et la formule choisie : économique, standard, confort ou prise en charge complète.",
    nearby: ["meru", "clermont", "compiegne", "creil"],
    faqs: [
      commonFaqs.quote,
      commonFaqs.parking,
      {
        question: "Faut-il prévoir un monte-meubles à Beauvais ?",
        answer:
          "Il est utile lorsque l'escalier est étroit, que l'ascenseur est absent ou que certains meubles ne passent pas par les accès intérieurs. Nous l'évaluons dès l'analyse technique.",
      },
      commonFaqs.services,
    ],
  },
  {
    id: "compiegne",
    kind: "city",
    name: "Compiègne",
    route: "/demenagement-compiegne-60200",
    postalCode: "60200",
    title: "Déménageur Compiègne (60200) | Devis gratuit",
    description:
      "Déménagement à Compiègne : appartements, maisons et transferts de bureaux. Préparez les accès et votre inventaire pour obtenir un devis gratuit.",
    eyebrow: "Compiégnois",
    h1: "Votre déménageur à Compiègne (60200)",
    heroLead:
      "Déménagement du Vexin organise les déménagements à Compiègne pour les particuliers et les entreprises. Le devis est préparé selon le volume, les deux adresses, les accès et les prestations retenues.",
    introTitle: "Préparer un déménagement dans le Compiégnois",
    intro: [
      "Dans le centre historique, photographiez la rue, l’entrée et la cage d’escalier. Près de la gare et dans les résidences, vérifiez l’ascenseur, les horaires autorisés et la distance depuis la zone de chargement. Les contraintes de circulation et de stationnement sont à anticiper aux deux adresses.",
      "Pour une maison autour de Compiègne, Margny-lès-Compiègne ou Venette, ajoutez caves, greniers et mobilier de jardin à l’inventaire. Pour un transfert professionnel, renseignez les postes de travail, les archives, les équipements sensibles et les créneaux d’accès aux locaux.",
    ],
    localProof:
      "Les photos des accès et l’inventaire détaillé permettent de définir les protections, le véhicule et la manutention nécessaires.",
    accessTitle: "Contraintes fréquentes à Compiègne",
    accessPoints: [
      "Centre historique : rues étroites et stationnement à réserver.",
      "Gare et résidences : ascenseurs, parties communes et créneaux d'accès.",
      "Maisons : accès jardin, caves, greniers et mobilier lourd.",
      "Entreprises : transfert d'archives, mobilier et postes informatiques.",
    ],
    priceGuide: "Le tarif dépend du volume, du kilométrage, des distances de portage et des prestations d’emballage ou de démontage. Pour un déménagement vers Paris ou une autre région, précisez les deux adresses et la période souhaitée afin d’étudier le trajet et les moyens nécessaires.",
    conversionTitle: "Quel prix pour un déménagement à Compiègne ?",
    conversionText:
      "Communiquez les deux adresses, votre inventaire et votre calendrier pour recevoir une proposition précisant les prestations, les protections et les éventuelles options.",
    nearby: ["noyon", "pont-sainte-maxence", "crepy-en-valois", "beauvais", "clermont"],
    faqs: [
      { question: "Comment préparer un transfert de bureaux à Compiègne ?", answer: "Recensez les postes de travail, le mobilier, les archives et les équipements sensibles. Indiquez les accès aux locaux et le calendrier souhaité pour définir les protections et la manutention au devis." },
      commonFaqs.quote,
      commonFaqs.parking,
      {
        question: "Intervenez-vous autour de Compiègne ?",
        answer:
          "Oui, nous couvrons Compiègne et les communes proches comme Margny-lès-Compiègne, Venette, Jaux, Choisy-au-Bac et les secteurs résidentiels du Compiégnois.",
      },
      commonFaqs.services,
    ],
  },
  {
    id: "creil",
    kind: "city",
    name: "Creil",
    route: "/demenagement-creil-60100",
    postalCode: "60100",
    title: "Déménagement Creil (60100) | Déménageur Creil Sud Oise",
    description:
      "Déménageur à Creil (60100) : appartements, maisons, bureaux, monte-meubles, accès urbains et devis gratuit personnalisé dans Creil Sud Oise.",
    eyebrow: "Bassin creillois",
    h1: "Déménagement à Creil",
    heroLead:
      "Un déménagement maîtrisé dans un secteur dense : résidences, stationnement, étages, bords de l'Oise, centre-ville et zones d'activités.",
    introTitle: "À Creil, la logistique urbaine fait la différence",
    intro: [
      "Creil concentre des accès variés : immeubles collectifs, appartements en étage, rues fréquentées, copropriétés, locaux professionnels et quartiers résidentiels proches de Nogent-sur-Oise, Montataire ou Saint-Maximin.",
      "Nous préparons chaque intervention pour limiter le portage inutile, protéger les parties communes et fluidifier le chargement même lorsque le stationnement est complexe.",
    ],
    localProof:
      "Notre méthode est adaptée aux environnements urbains : repérage, protection, équipe dimensionnée et possibilité de monte-meubles si l'accès intérieur n'est pas optimal.",
    accessTitle: "Points sensibles à Creil",
    accessPoints: [
      "Immeubles : ascenseur, escalier, couloirs, caves et local encombrants.",
      "Rues denses : stationnement et sécurité du camion.",
      "Bords de l'Oise : accès, ponts, horaires et circulation.",
      "Zones professionnelles : transfert rapide de mobilier et archives.",
    ],
    conversionTitle: "Un devis pensé pour les accès difficiles",
    conversionText:
      "Votre devis prend en compte la manutention réelle : étage, distance de portage, volume, fragiles et moyens techniques nécessaires.",
    nearby: ["nogent-sur-oise", "montataire", "chantilly", "senlis"],
    faqs: [
      commonFaqs.quote,
      {
        question: "Pouvez-vous déménager un appartement sans ascenseur à Creil ?",
        answer:
          "Oui. Nous évaluons l'escalier, le nombre d'étages, les meubles volumineux et l'intérêt d'un monte-meubles pour sécuriser et accélérer l'intervention.",
      },
      commonFaqs.parking,
      commonFaqs.services,
    ],
  },
  {
    id: "nogent-sur-oise",
    kind: "city",
    name: "Nogent-sur-Oise",
    route: "/demenagement-nogent-sur-oise-60180",
    postalCode: "60180",
    title: "Déménageur Nogent-sur-Oise (60180) | Devis gratuit",
    description:
      "Déménagement à Nogent-sur-Oise : résidences, maisons et bureaux près de Creil. Préparez le volume, les accès et demandez un devis gratuit.",
    eyebrow: "Creil Sud Oise",
    h1: "Votre déménageur à Nogent-sur-Oise (60180)",
    heroLead:
      "Déménagement du Vexin prépare les départs et les arrivées à Nogent-sur-Oise, dans le bassin creillois. Chaque devis tient compte de l’inventaire, des deux adresses et des conditions de chargement.",
    introTitle: "Organiser un déménagement à Nogent-sur-Oise et dans le bassin creillois",
    intro: [
      "Dans les résidences collectives, identifiez le bâtiment, l’étage, la taille de l’ascenseur et les conditions de réservation. Si le camion doit rester à distance de l’entrée, estimez le portage et signalez les marches ou obstacles.",
      "Pour une maison ou un pavillon, mesurez le portail, les accès à la cave et au garage. Pour un trajet entre Nogent-sur-Oise, Creil, Montataire ou une autre commune, communiquez les contraintes des deux logements avant de choisir une formule.",
    ],
    localProof:
      "L’étude des accès du bâtiment et du véhicule permet de préparer une proposition avec les moyens de manutention adaptés.",
    accessTitle: "À prévoir à Nogent-sur-Oise",
    accessPoints: [
      "Copropriétés : protections et créneaux de passage.",
      "Maisons : accès allée, garage, cave, mobilier lourd.",
      "Stationnement : réservation utile selon rue et distance de portage.",
      "Trajets régionaux : coordination vers Paris, Val-d'Oise, Somme ou Aisne.",
    ],
    priceGuide: "Le prix varie selon le volume, les étages, les distances de portage et le trajet. Pour un studio ou un T2, indiquez les cartons que vous préparez et les meubles à démonter. Pour des objets encombrants, renseignez leurs dimensions et les passages disponibles.",
    conversionTitle: "Quel prix pour un déménagement à Nogent-sur-Oise ?",
    conversionText:
      "Communiquez les deux adresses, votre inventaire et votre calendrier pour recevoir une proposition précisant les prestations, les protections et les éventuelles options.",
    nearby: ["creil", "montataire", "pont-sainte-maxence", "chantilly", "clermont"],
    faqs: [
      { question: "Comment déménager un appartement en étage à Nogent-sur-Oise ?", answer: "Précisez la taille de l’ascenseur, la largeur des passages, les dimensions des meubles et la distance de portage. Une étude des accès permet de déterminer les protections et les moyens de manutention adaptés." },
      commonFaqs.quote, commonFaqs.parking, commonFaqs.services,
    ],
  },
  {
    id: "senlis",
    kind: "city",
    name: "Senlis",
    route: "/demenagement-senlis-60300",
    postalCode: "60300",
    title: "Déménageur Senlis (60300) | Devis gratuit",
    description:
      "Déménagement à Senlis : centre historique, maisons, appartements et bureaux. Anticipez les accès et demandez un devis gratuit personnalisé.",
    eyebrow: "Sud de l'Oise",
    h1: "Votre déménageur à Senlis (60300)",
    heroLead:
      "Déménagement du Vexin prépare votre déménagement à Senlis, du centre ancien aux quartiers résidentiels. La proposition est établie selon les accès, le volume, la distance et les prestations retenues.",
    introTitle: "Préparer les accès du centre historique de Senlis",
    intro: [
      "Dans les rues du centre historique, photographiez les accès depuis la rue, les escaliers et les zones de chargement possibles. Vérifiez les restrictions de circulation et les conditions d’autorisation de stationnement auprès de la commune avant la date retenue.",
      "Pour une maison, indiquez les marches, les caves, les portails et les sols à protéger. Pour un transfert professionnel ou un départ vers l’Île-de-France par l’A1, précisez les créneaux de chargement et les contraintes de livraison aux deux adresses.",
    ],
    localProof:
      "Une analyse des accès et de l’inventaire aide à définir la taille du véhicule, les protections et les moyens de manutention.",
    accessTitle: "Points sensibles à Senlis",
    accessPoints: [
      "Centre médiéval : accès étroits et stationnement à prévoir.",
      "Maisons anciennes : sols, murs, escaliers et mobilier fragile.",
      "Objets de valeur : emballage renforcé et manutention dédiée.",
      "A1 et trajets IDF : organisation efficace pour les mutations.",
    ],
    priceGuide: "Le prix dépend notamment du volume, du kilométrage, des distances de portage et de la formule choisie. Lorsque les accès sont étroits, décrivez les ouvertures et les dimensions des meubles pour déterminer si un équipement complémentaire est nécessaire.",
    conversionTitle: "Quel prix pour un déménagement à Senlis ?",
    conversionText:
      "Communiquez les deux adresses, votre inventaire et votre calendrier pour recevoir une proposition précisant les prestations, les protections et les éventuelles options.",
    nearby: ["chantilly", "creil", "pont-sainte-maxence", "lamorlaye"],
    faqs: [
      commonFaqs.quote,
      {
        question: "Le centre ancien de Senlis pose-t-il un problème ?",
        answer:
          "Non, mais il doit être anticipé. Nous évaluons l'accès camion, le portage, les protections et les autorisations utiles avant de confirmer le dispositif.",
      },
      commonFaqs.parking,
      commonFaqs.services,
    ],
  },
  {
    id: "crepy-en-valois",
    kind: "city",
    name: "Crépy-en-Valois",
    route: "/demenagement-crepy-en-valois-60800",
    postalCode: "60800",
    title: "Déménagement Crépy-en-Valois (60800) | Pays de Valois",
    description:
      "Déménageur à Crépy-en-Valois (60800) : maisons, appartements, départs vers l'Île-de-France ou l'Oise, devis gratuit personnalisé.",
    eyebrow: "Pays de Valois",
    h1: "Déménagement à Crépy-en-Valois",
    heroLead:
      "Une solution locale pour déménager à Crépy-en-Valois, dans le Pays de Valois, entre maisons familiales, centre ancien et trajets vers l'Île-de-France.",
    introTitle: "Un secteur idéal pour une logistique bien préparée",
    intro: [
      "Crépy-en-Valois attire des familles, actifs et entreprises qui recherchent une localisation connectée à l'Oise, à l'Aisne et à l'Île-de-France. Les volumes sont souvent familiaux, avec caves, garages et mobilier complet.",
      "Nous préparons les accès, les protections et le chargement afin de réduire la durée d'intervention et sécuriser le transport.",
    ],
    localProof:
      "Notre maillage Oise permet de relier Crépy-en-Valois à Compiègne, Senlis, Nanteuil-le-Haudouin, Paris ou aux communes du Valois.",
    accessTitle: "À anticiper à Crépy-en-Valois",
    accessPoints: [
      "Maisons familiales : volume, garage, extérieur et mobilier lourd.",
      "Centre ancien : stationnement, rues plus étroites, portage.",
      "Trajets IDF : optimisation du chargement et des horaires.",
      "Entreprises locales : transfert de mobilier et archives.",
    ],
    conversionTitle: "Un devis précis pour votre volume réel",
    conversionText:
      "Nous évaluons votre inventaire, vos contraintes de départ et d'arrivée, puis nous proposons une formule adaptée à votre budget.",
    nearby: ["compiegne", "senlis", "pont-sainte-maxence", "noyon"],
    faqs: [commonFaqs.quote, commonFaqs.parking, commonFaqs.services],
  },
  {
    id: "montataire",
    kind: "city",
    name: "Montataire",
    route: "/demenagement-montataire-60160",
    postalCode: "60160",
    title: "Déménagement Montataire (60160) | Bassin creillois, devis gratuit",
    description:
      "Déménageur à Montataire (60160) : appartements, maisons, zones d'activités, transfert professionnel et devis gratuit personnalisé.",
    eyebrow: "Creil Sud Oise",
    h1: "Déménagement à Montataire",
    heroLead:
      "Une organisation efficace pour déménager à Montataire, entre logements collectifs, maisons, zones d'activités et proximité de Creil.",
    introTitle: "Une logistique adaptée au bassin industriel et résidentiel",
    intro: [
      "Montataire combine résidences, quartiers pavillonnaires et activité économique. Cette diversité impose de bien anticiper les accès, les horaires et la nature des biens à transporter.",
      "Nos équipes prennent en charge les déménagements de logements et les transferts professionnels avec la même rigueur : protection, inventaire, chargement et livraison contrôlée.",
    ],
    localProof:
      "La proximité avec Creil, Nogent-sur-Oise et Saint-Maximin permet des interventions rapides et bien coordonnées.",
    accessTitle: "Contraintes courantes à Montataire",
    accessPoints: [
      "Logements collectifs : escaliers, ascenseurs, caves, parties communes.",
      "Maisons : accès camion, portage, mobilier lourd.",
      "Professionnels : archives, mobilier, équipements sensibles.",
      "Axes du bassin creillois : horaires et circulation à optimiser.",
    ],
    conversionTitle: "Un devis ajusté à la réalité terrain",
    conversionText:
      "Nous précisons le volume, les accès, le nombre de déménageurs et les protections incluses pour cadrer le budget avant validation.",
    nearby: ["creil", "nogent-sur-oise", "chantilly", "senlis"],
    faqs: [commonFaqs.quote, commonFaqs.parking, commonFaqs.services],
  },
  {
    id: "meru",
    kind: "city",
    name: "Méru",
    route: "/demenagement-meru-60110",
    postalCode: "60110",
    title: "Déménageur Méru (60110) | Devis gratuit",
    description:
      "Déménagement à Méru : maisons, appartements et trajets vers le Val-d’Oise ou Paris. Préparez votre inventaire et demandez un devis gratuit.",
    eyebrow: "Pays des Sablons",
    h1: "Votre déménageur à Méru (60110)",
    heroLead:
      "Déménagement du Vexin prépare les départs et les arrivées à Méru, dans le Pays des Sablons. Chaque proposition tient compte des deux adresses, du volume, des accès et de la formule souhaitée.",
    introTitle: "Organiser un déménagement entre Méru et le Val-d’Oise",
    intro: [
      "Pour une maison, relevez la largeur du portail, la distance entre l’entrée et la rue et les accès à la cave ou au garage. Ajoutez le mobilier de jardin et les outils à l’inventaire. Pour un appartement, précisez l’étage, la taille de l’ascenseur et l’emplacement possible du camion.",
      "Pour un départ vers Chambly, Méry-sur-Oise ou Paris, communiquez les deux adresses et les dates souhaitées. La distance, les conditions de circulation sur l’axe A16 et les contraintes de chargement permettent d’établir le trajet et les prestations.",
    ],
    localProof:
      "Un volume complet et des photos des accès facilitent la préparation du véhicule et des protections nécessaires pour votre projet.",
    accessTitle: "À prévoir à Méru",
    accessPoints: [
      "Pavillons : accès, garage, cave, mobilier familial.",
      "Résidences : ascenseur, protections, créneaux d'intervention.",
      "Trajets vers l'IDF : horaires et temps de route.",
      "Petits volumes : solution adaptée et économique.",
    ],
    priceGuide: "Le prix dépend du volume, du trajet et du temps de manutention aux deux adresses. Pour un petit déménagement, indiquez quels cartons vous préparez et quels meubles nécessitent un démontage. Pour une maison, incluez toutes les dépendances avant de comparer les devis.",
    conversionTitle: "Quel prix pour un déménagement à Méru ?",
    conversionText:
      "Communiquez les deux adresses, votre inventaire et votre calendrier pour recevoir une proposition précisant les prestations, les protections et les éventuelles options.",
    nearby: ["beauvais", "chambly", "lamorlaye", "creil", "clermont"],
    faqs: [
      { question: "Comment préparer un déménagement de Méru vers le Val-d’Oise ?", answer: "Indiquez les dates, les deux adresses et le volume à transporter, ainsi que l’étage, les accès et les contraintes de chargement. Le devis précise le trajet, les prestations et les moyens nécessaires." },
      commonFaqs.quote, commonFaqs.parking, commonFaqs.services,
    ],
  },
  {
    id: "noyon",
    kind: "city",
    name: "Noyon",
    route: "/demenagement-noyon-60400",
    postalCode: "60400",
    title: "Déménagement Noyon (60400) | Déménageur Oise, devis gratuit",
    description:
      "Déménageur à Noyon (60400) : centre historique, maisons, appartements, départs longue distance et devis gratuit personnalisé.",
    eyebrow: "Pays Noyonnais",
    h1: "Déménagement à Noyon",
    heroLead:
      "Une prestation organisée pour déménager à Noyon, entre centre historique, quartiers résidentiels, villages proches et trajets vers Compiègne.",
    introTitle: "Noyon demande une préparation fine des accès",
    intro: [
      "Le centre historique, les rues autour de la cathédrale, les maisons anciennes et les quartiers résidentiels demandent une vraie vigilance sur le stationnement et les protections.",
      "Nous organisons votre déménagement en tenant compte du volume, des escaliers, des caves, des extérieurs et de la destination finale.",
    ],
    localProof:
      "Notre maillage dans l'Oise permet de relier Noyon à Compiègne, Chauny, Roye, l'Aisne ou l'Île-de-France selon votre projet.",
    accessTitle: "Points sensibles à Noyon",
    accessPoints: [
      "Centre ancien : stationnement et portage à anticiper.",
      "Maisons : mobilier complet, garage, cave, dépendances.",
      "Longue distance : chargement sécurisé et planning précis.",
      "Petits volumes : solution souple et économique.",
    ],
    conversionTitle: "Une estimation claire avant validation",
    conversionText:
      "Nous définissons les moyens nécessaires pour une prestation fiable, sans option inutile, mais avec les protections indispensables.",
    nearby: ["compiegne", "crepy-en-valois", "pont-sainte-maxence", "beauvais"],
    faqs: [commonFaqs.quote, commonFaqs.parking, commonFaqs.services],
  },
  {
    id: "pont-sainte-maxence",
    kind: "city",
    name: "Pont-Sainte-Maxence",
    route: "/demenagement-pont-sainte-maxence-60700",
    postalCode: "60700",
    title: "Déménagement Pont-Sainte-Maxence (60700) | Devis gratuit",
    description:
      "Déménageur à Pont-Sainte-Maxence (60700), vallée de l'Oise : maisons, appartements, accès, monte-meubles et devis gratuit personnalisé.",
    eyebrow: "Vallée de l'Oise",
    h1: "Déménagement à Pont-Sainte-Maxence",
    heroLead:
      "Une logistique maîtrisée dans la vallée de l'Oise, entre ponts, gare, maisons familiales et proximité de Senlis, Creil et Compiègne.",
    introTitle: "Un secteur où les trajets et accès comptent",
    intro: [
      "Pont-Sainte-Maxence est un point de passage important entre le sud de l'Oise et le Compiégnois. Les interventions demandent d'anticiper les franchissements, le stationnement et les horaires de circulation.",
      "Nous préparons votre déménagement selon votre logement : appartement, maison, résidence proche gare, local professionnel ou départ longue distance.",
    ],
    localProof:
      "Notre organisation couvre Pont-Sainte-Maxence, Les Ageux, Brenouille, Verneuil-en-Halatte et les communes proches.",
    accessTitle: "À anticiper à Pont-Sainte-Maxence",
    accessPoints: [
      "Vallée de l'Oise : circulation et horaires de passage.",
      "Maisons : accès camion, mobilier lourd, jardin.",
      "Résidences : protection des parties communes.",
      "Trajets régionaux : Senlis, Creil, Compiègne, Paris.",
    ],
    conversionTitle: "Un devis adapté à votre trajet",
    conversionText:
      "Nous prenons en compte le point de départ, l'arrivée, les accès et la formule pour construire un prix cohérent.",
    nearby: ["senlis", "creil", "compiegne", "chantilly"],
    faqs: [commonFaqs.quote, commonFaqs.parking, commonFaqs.services],
  },
  {
    id: "chantilly",
    kind: "city",
    name: "Chantilly",
    route: "/demenagement-chantilly-60500",
    postalCode: "60500",
    title: "Déménageur Chantilly (60500) | Devis gratuit",
    description:
      "Déménagement à Chantilly : maisons, appartements et mobilier fragile. Préparez les accès et les protections, puis demandez un devis gratuit.",
    eyebrow: "Aire cantilienne",
    h1: "Votre déménageur à Chantilly (60500)",
    heroLead:
      "Déménagement du Vexin accompagne les particuliers et les entreprises à Chantilly. Le devis précise les prestations selon le mobilier, l’inventaire et les conditions d’accès.",
    introTitle: "Préparer le transport de votre mobilier à Chantilly",
    intro: [
      "Près du centre-ville et de la gare, relevez les dimensions des portes, escaliers et ascenseurs ainsi que la distance entre l’entrée et le véhicule. Pour une propriété résidentielle, signalez les sols à protéger et la largeur du portail.",
      "Listez à part les tableaux, miroirs, luminaires et meubles anciens, avec leurs dimensions, leur état et leur fragilité. Les éventuelles caisses, protections et modalités de démontage sont étudiées avec vous selon les caractéristiques des objets.",
    ],
    localProof:
      "Les photos et les dimensions des objets sensibles permettent de déterminer les protections et moyens de manutention adaptés.",
    accessTitle: "Points sensibles à Chantilly",
    accessPoints: [
      "Mobilier de valeur : emballage renforcé et manutention dédiée.",
      "Centre-ville : stationnement, portage, horaires.",
      "Maisons : sols, escaliers, extérieurs, objets lourds.",
      "Trajets IDF : coordination depuis ou vers Paris et Val-d'Oise.",
    ],
    priceGuide: "Le tarif tient compte du volume, du trajet, des accès et des protections nécessaires. Lorsque votre inventaire comprend du mobilier ancien ou des objets de valeur, faites préciser au devis les moyens d’emballage et de manutention retenus.",
    conversionTitle: "Quel prix pour un déménagement à Chantilly ?",
    conversionText:
      "Communiquez les deux adresses, votre inventaire et votre calendrier pour recevoir une proposition précisant les prestations, les protections et les éventuelles options.",
    nearby: ["lamorlaye", "gouvieux", "senlis", "creil"],
    faqs: [
      commonFaqs.quote,
      {
        question: "Prenez-vous en charge les objets fragiles à Chantilly ?",
        answer:
          "Oui. Nous proposons l'emballage du fragile, les protections renforcées et une manutention dédiée pour tableaux, miroirs, luminaires, vaisselle, mobilier ancien ou objets de valeur.",
      },
      commonFaqs.parking,
      commonFaqs.services,
    ],
  },
  {
    id: "clermont",
    kind: "city",
    name: "Clermont",
    route: "/demenagement-clermont-60600",
    postalCode: "60600",
    title: "Déménageur Clermont (60600) | Devis gratuit",
    description:
      "Déménagement à Clermont dans l’Oise : maisons, appartements, accès en pente et trajets régionaux. Comparez les formules et demandez un devis gratuit.",
    eyebrow: "Clermontois",
    h1: "Votre déménageur à Clermont (60600)",
    heroLead:
      "Notre équipe prépare les déménagements à Clermont dans l’Oise, du centre-ville aux maisons du Clermontois. Les prestations sont établies selon le volume, la configuration des accès et la destination.",
    introTitle: "Préparer les accès et les trajets dans le Clermontois",
    intro: [
      "Dans les rues vallonnées du centre de Clermont, relevez les marches, la pente éventuelle et la distance entre l’entrée et l’emplacement possible du camion. Pour un appartement, mesurez les portes, la cage d’escalier et l’ascenseur.",
      "Pour une maison dans le Clermontois, incluez les caves, les combles, les dépendances et le mobilier extérieur dans votre inventaire. Pour un départ vers Beauvais, Creil ou Méru, indiquez les deux adresses et les dates souhaitées pour organiser le trajet.",
    ],
    localProof:
      "Un inventaire complet et des photos des accès permettent d’évaluer la manutention et d’adapter le véhicule au projet.",
    accessTitle: "À anticiper à Clermont",
    accessPoints: [
      "Rues vallonnées : stationnement et distances de portage.",
      "Maisons : cave, garage, combles, mobilier volumineux.",
      "Résidences : protection des parties communes.",
      "Gare et mutations : trajets vers Beauvais, Creil, Paris.",
    ],
    priceGuide: "Le tarif dépend du volume, de la distance, des conditions d’accès et du niveau d’accompagnement choisi. Un accès en pente ou un portage prolongé peut nécessiter une organisation particulière, à étudier en amont et à préciser au devis.",
    conversionTitle: "Quel prix pour un déménagement à Clermont dans l’Oise ?",
    conversionText:
      "Communiquez les deux adresses, votre inventaire et votre calendrier pour recevoir une proposition précisant les prestations, les protections et les éventuelles options.",
    nearby: ["beauvais", "creil", "pont-sainte-maxence", "meru", "compiegne", "nogent-sur-oise"],
    faqs: [
      { question: "Comment préparer un déménagement dans une rue en pente à Clermont ?", answer: "Joignez des photos de la rue et de l’entrée, indiquez la pente, les marches et la distance de portage. Les conditions de stationnement et les moyens de manutention sont étudiés avant le devis." },
      commonFaqs.quote, commonFaqs.parking, commonFaqs.services,
    ],
  },
  {
    id: "chambly",
    kind: "city",
    name: "Chambly",
    route: "/demenagement-chambly-60230",
    postalCode: "60230",
    title: "Déménagement Chambly (60230) | Sud Oise, Val-d'Oise, devis personnalisé",
    description:
      "Déménageur à Chambly (60230) : sud de l'Oise, accès A16, maisons, appartements, départs vers Val-d'Oise ou Paris. Devis gratuit.",
    eyebrow: "Sud de l'Oise",
    h1: "Déménagement à Chambly",
    heroLead:
      "Une solution efficace pour déménager à Chambly, ville charnière entre Oise, Val-d'Oise et Île-de-France.",
    introTitle: "Chambly, un secteur stratégique pour les actifs mobiles",
    intro: [
      "Chambly bénéficie d'une position très recherchée : proximité de l'A16, du Val-d'Oise, de Paris et des communes résidentielles du sud de l'Oise.",
      "Les projets concernent souvent des maisons familiales, appartements, mutations professionnelles ou départs longue distance nécessitant un planning précis.",
    ],
    localProof:
      "Nous savons optimiser les trajets entre Chambly, Méru, Persan, L'Isle-Adam, Beauvais et Paris.",
    accessTitle: "À prévoir à Chambly",
    accessPoints: [
      "Maisons familiales : volume complet et mobilier lourd.",
      "Accès A16 : horaires de circulation à optimiser.",
      "Déménagements vers IDF : coordination fine du trajet.",
      "Petits volumes : formules souples et rapides.",
    ],
    conversionTitle: "Un devis pensé pour le sud Oise",
    conversionText:
      "Nous intégrons les distances réelles, les accès et votre niveau d'accompagnement pour une estimation fiable.",
    nearby: ["meru", "lamorlaye", "beauvais", "chantilly"],
    faqs: [commonFaqs.quote, commonFaqs.parking, commonFaqs.services],
  },
  {
    id: "lamorlaye",
    kind: "city",
    name: "Lamorlaye",
    route: "/demenagement-lamorlaye-60260",
    postalCode: "60260",
    title: "Déménagement Lamorlaye (60260) | Service soigné, devis personnalisé",
    description:
      "Déménageur à Lamorlaye (60260) : maisons, propriétés, mobilier fragile, objets de valeur, transfert vers Paris ou Oise. Devis gratuit.",
    eyebrow: "Aire cantilienne",
    h1: "Déménagement à Lamorlaye",
    heroLead:
      "Une prestation soignée pour déménager à Lamorlaye, avec une attention particulière aux maisons, propriétés et biens fragiles.",
    introTitle: "Lamorlaye demande une organisation premium",
    intro: [
      "Lamorlaye présente souvent des volumes familiaux importants, des accès de propriété, du mobilier de qualité et des objets fragiles qui exigent une manutention experte.",
      "Nous préparons le chargement, les protections et l'équipe pour travailler proprement, limiter les risques et respecter les lieux.",
    ],
    localProof:
      "Notre logique d'intervention privilégie le soin : emballage, protection des sols, manutention contrôlée et planning confortable.",
    accessTitle: "À anticiper à Lamorlaye",
    accessPoints: [
      "Propriétés : accès portail, allée, stationnement camion.",
      "Mobilier fragile : emballage renforcé, couvertures, housses.",
      "Objets lourds : pianos, bibliothèques, armoires, électroménager.",
      "Trajets IDF/Oise : coordination des horaires.",
    ],
    conversionTitle: "Un devis orienté protection",
    conversionText:
      "Nous chiffrons la prestation selon le niveau de soin requis, la formule choisie et les protections nécessaires.",
    nearby: ["chantilly", "gouvieux", "senlis", "chambly"],
    faqs: [commonFaqs.quote, commonFaqs.parking, commonFaqs.services],
  },
  {
    id: "gouvieux",
    kind: "city",
    name: "Gouvieux",
    route: "/demenagement-gouvieux-60270",
    postalCode: "60270",
    title: "Déménagement Gouvieux (60270) | Aire cantilienne, devis gratuit",
    description:
      "Déménageur à Gouvieux (60270) : maisons, appartements, mobilier fragile, accès résidentiels et devis gratuit personnalisé.",
    eyebrow: "Aire cantilienne",
    h1: "Déménagement à Gouvieux",
    heroLead:
      "Une organisation soignée pour déménager à Gouvieux, entre cadre résidentiel, proximité de Chantilly et accès vers l'Île-de-France.",
    introTitle: "Gouvieux privilégie le soin et l'anticipation",
    intro: [
      "À Gouvieux, les projets concernent souvent des maisons, appartements familiaux, biens fragiles et trajets vers Paris, le Val-d'Oise ou d'autres communes de l'Oise.",
      "Nous adaptons les protections, le véhicule et l'équipe à la configuration du logement pour garantir une intervention propre et efficace.",
    ],
    localProof:
      "Notre proximité avec Chantilly, Lamorlaye, Senlis et Creil facilite la préparation de vos trajets locaux ou longue distance.",
    accessTitle: "À prévoir à Gouvieux",
    accessPoints: [
      "Maisons : accès, extérieurs, mobilier familial.",
      "Objets fragiles : emballage et manutention renforcés.",
      "Résidences : parties communes et horaires.",
      "Trajets vers Paris : planning et optimisation du chargement.",
    ],
    conversionTitle: "Un devis simple, précis et rassurant",
    conversionText:
      "Nous clarifions les moyens, la formule, les protections et le planning pour une décision rapide.",
    nearby: ["chantilly", "lamorlaye", "senlis", "creil"],
    faqs: [commonFaqs.quote, commonFaqs.parking, commonFaqs.services],
  },
];

export const OISE_LOCATION_BY_ID = Object.fromEntries(
  OISE_LOCATIONS.map((location) => [location.id, location])
) as Record<OiseLocationId, OiseLocation>;

export const OISE_DEPARTMENT_LOCATION = OISE_LOCATION_BY_ID.oise;

export const OISE_CITY_LOCATIONS = OISE_LOCATIONS.filter(
  (location) => location.kind === "city"
);

export const OISE_LOCATION_ROUTES = OISE_LOCATIONS.map((location) => location.route);

export function getOiseLocation(id: OiseLocationId): OiseLocation {
  return OISE_LOCATION_BY_ID[id];
}

export function getOiseMetadata(id: OiseLocationId): Metadata {
  const location = getOiseLocation(id);

  return {
    title: location.title,
    description: location.description,
    alternates: {
      canonical: `${BASE_URL}${location.route}`,
    },
    openGraph: {
      title: location.title,
      description: location.description,
      url: `${BASE_URL}${location.route}`,
      type: "website",
    },
  };
}

export function getOiseNearbyLocations(location: OiseLocation): OiseLocation[] {
  return location.nearby.map((id) => getOiseLocation(id));
}
